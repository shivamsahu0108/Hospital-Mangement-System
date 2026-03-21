package com.hms.gateway.Filter;

import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;

import reactor.core.publisher.Mono;

@Component
public class GatewayLoggingFilter implements GlobalFilter {

  @Override
  public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {

    long start = System.currentTimeMillis();

    return chain.filter(exchange).then(
        Mono.fromRunnable(() -> {

          long time = System.currentTimeMillis() - start;

          int status = exchange.getResponse().getStatusCode().value();

          String color;

          if (status >= 200 && status < 300) {
            color = "\u001B[32m"; // GREEN
          } else if (status >= 400 && status < 500) {
            color = "\u001B[33m"; // YELLOW
          } else if (status >= 500) {
            color = "\u001B[31m"; // RED
          } else {
            color = "\u001B[0m"; // DEFAULT
          }

          String reset = "\u001B[0m";
          String statusText = status >= 500 ? "[ERROR]" : status >= 400 ? "[WARN]" : "[OK]";

          System.out.println(
              color + statusText +
                  " API: " + exchange.getRequest().getMethod() +
                  " " + exchange.getRequest().getPath() +
                  " | Status: " + status +
                  " | Time: " + time + "ms" +
                  reset);
        }));
  }
}
