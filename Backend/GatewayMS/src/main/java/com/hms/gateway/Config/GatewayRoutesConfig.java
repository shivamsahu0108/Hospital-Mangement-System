package com.hms.gateway.Config;

import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.hms.gateway.Filter.TokenFilter;

@Configuration
public class GatewayRoutesConfig {

    private final TokenFilter tokenFilter;

    public GatewayRoutesConfig(TokenFilter tokenFilter) {
        this.tokenFilter = tokenFilter;
    }

    @Bean
    public RouteLocator customRouteLocator(RouteLocatorBuilder builder) {

        return builder.routes()

                .route("USERMS", r -> r
                        .path("/user/**")
                        .filters(f -> f
                                .filter(tokenFilter.apply(new TokenFilter.Config()))
                                .dedupeResponseHeader("Access-Control-Allow-Origin", "RETAIN_UNIQUE")
                                .dedupeResponseHeader("Access-Control-Allow-Credentials", "RETAIN_UNIQUE"))
                        .uri("lb://USERMS"))

                .route("PROFILEMS", r -> r
                        .path("/profile/**")
                        .filters(f -> f
                                .filter(tokenFilter.apply(new TokenFilter.Config()))
                                .dedupeResponseHeader("Access-Control-Allow-Origin", "RETAIN_UNIQUE")
                                .dedupeResponseHeader("Access-Control-Allow-Credentials", "RETAIN_UNIQUE"))
                        .uri("lb://PROFILEMS"))

                .route("APPOINTMENTMS", r -> r
                        .path("/appointment/**")
                        .filters(f -> f
                                .filter(tokenFilter.apply(new TokenFilter.Config()))
                                .dedupeResponseHeader("Access-Control-Allow-Origin", "RETAIN_UNIQUE")
                                .dedupeResponseHeader("Access-Control-Allow-Credentials", "RETAIN_UNIQUE"))
                        .uri("lb://APPOINTMENTMS"))

                .route("PHARMACYMS", r -> r
                        .path("/pharmacy/**")
                        .filters(f -> f
                                .filter(tokenFilter.apply(new TokenFilter.Config()))
                                .dedupeResponseHeader("Access-Control-Allow-Origin", "RETAIN_UNIQUE")
                                .dedupeResponseHeader("Access-Control-Allow-Credentials", "RETAIN_UNIQUE"))
                        .uri("lb://PHARMACYMS"))

                .route("MEDIAMS", r -> r
                        .path("/media/**")
                        .filters(f -> f
                                .filter(tokenFilter.apply(new TokenFilter.Config()))
                                .dedupeResponseHeader("Access-Control-Allow-Origin", "RETAIN_UNIQUE")
                                .dedupeResponseHeader("Access-Control-Allow-Credentials", "RETAIN_UNIQUE"))
                        .uri("lb://MEDIAMS"))

                .build();
    }
}