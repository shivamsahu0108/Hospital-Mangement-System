package com.hms.gateway.Filter;

import java.nio.charset.StandardCharsets;
import java.time.Instant;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.gateway.filter.GatewayFilter;
import org.springframework.cloud.gateway.filter.factory.AbstractGatewayFilterFactory;
import org.springframework.core.io.buffer.DataBuffer;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import reactor.core.publisher.Mono;

@Component
public class TokenFilter extends AbstractGatewayFilterFactory<TokenFilter.Config> {

    @Value("${jwt.secret}")
    private String secretKey;

    public TokenFilter() {
        super(Config.class);
    }

    @Override
    public GatewayFilter apply(Config config) {

        return (exchange, chain) -> {

            long startTime = System.currentTimeMillis();

            if (exchange.getRequest().getMethod() == HttpMethod.OPTIONS) {
                return chain.filter(exchange);
            }

            String path = exchange.getRequest().getPath().toString();
            String method = exchange.getRequest().getMethod().name();

            // LOGIN & REGISTER (NO AUTH CHECK)
            if (path.contains("/user/login") || path.contains("/user/register")) {

                ServerWebExchange mutatedExchange = exchange.mutate()
                        .request(r -> r.header("X-Secret-Key", "SECRET"))
                        .build();

                return chain.filter(mutatedExchange)
                        .then(Mono.fromRunnable(() -> {

                            long time = System.currentTimeMillis() - startTime;
                            int status = mutatedExchange.getResponse().getStatusCode().value();

                            String type = "AUTH";

                            log(type, method, path, status, time);
                        }));
            }

            // AUTH HEADER CHECK
            String authHeader = exchange.getRequest()
                    .getHeaders()
                    .getFirst(HttpHeaders.AUTHORIZATION);

            if (authHeader == null || !authHeader.startsWith("Bearer ")) {
                return unauthorized(exchange, method, path, startTime,
                        "Authorization header is missing or invalid");
            }

            String token = authHeader.substring(7);

            try {
                Claims claims = Jwts.parserBuilder()
                        .setSigningKey(
                                Keys.hmacShaKeyFor(secretKey.getBytes(StandardCharsets.UTF_8)))
                        .build()
                        .parseClaimsJws(token)
                        .getBody();

                ServerWebExchange mutatedExchange = exchange.mutate()
                        .request(r -> r.header("X-Secret-Key", "SECRET"))
                        .build();

                return chain.filter(mutatedExchange)
                        .then(Mono.fromRunnable(() -> {

                            long time = System.currentTimeMillis() - startTime;
                            int status = mutatedExchange.getResponse().getStatusCode().value();

                            log("API", method, path, status, time);
                        }));

            } catch (Exception e) {
                return unauthorized(exchange, method, path, startTime,
                        "Invalid or expired token");
            }
        };
    }

    private Mono<Void> unauthorized(ServerWebExchange exchange,
            String method,
            String path,
            long startTime,
            String message) {

        long time = System.currentTimeMillis() - startTime;

        log("ERROR", method, path, 401, time);

        exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED);
        exchange.getResponse().getHeaders().setContentType(MediaType.APPLICATION_JSON);

        String body = String.format("""
                {
                  "status": 401,
                  "error": "Unauthorized",
                  "message": "%s",
                  "path": "%s",
                  "timestamp": "%s"
                }
                """,
                message,
                path,
                Instant.now());

        DataBuffer buffer = exchange.getResponse()
                .bufferFactory()
                .wrap(body.getBytes(StandardCharsets.UTF_8));

        return exchange.getResponse().writeWith(Mono.just(buffer));
    }

    // COMMON LOG METHOD (SINGLE LOG PER REQUEST)
    private void log(String type, String method, String path, int status, long time) {

        String color;

        if (status >= 200 && status < 300) {
            color = "\u001B[32m"; // GREEN
        } else if (status >= 400 && status < 500) {
            color = "\u001B[33m"; // YELLOW
        } else {
            color = "\u001B[31m"; // RED
        }

        String reset = "\u001B[0m";

        System.out.println(
                color +
                        "[" + type + "] " +
                        method + " " + path +
                        " | Status: " + status +
                        " | Time: " + time + "ms" +
                        reset);
    }

    public static class Config {
    }
}