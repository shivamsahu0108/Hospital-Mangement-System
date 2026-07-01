package com.hms.gateway.Config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.hms.gateway.Filter.TokenFilter;

@Configuration
public class GatewayRoutesConfig {

        private final TokenFilter tokenFilter;

        @Value("${userMs.url}")
        private String userMsUrl;

        @Value("${profileMs.url}")
        private String profileMsUrl;

        @Value("${appointmentMs.url}")
        private String appointmentMsUrl;

        @Value("${pharmacyMs.url}")
        private String pharmacyMsUrl;

        @Value("${mediaMs.url}")
        private String mediaMsUrl;

        public GatewayRoutesConfig(TokenFilter tokenFilter) {
                this.tokenFilter = tokenFilter;
        }

        @Bean
        public RouteLocator customRouteLocator(RouteLocatorBuilder builder) {

                return builder.routes()
                                .route("UserMs", r -> r
                                                .path("/user/**")
                                                .filters(f -> f
                                                                .filter(tokenFilter.apply(new TokenFilter.Config()))
                                                                .dedupeResponseHeader("Access-Control-Allow-Origin",
                                                                                "RETAIN_UNIQUE")
                                                                .dedupeResponseHeader(
                                                                                "Access-Control-Allow-Credentials",
                                                                                "RETAIN_UNIQUE"))
                                                .uri(userMsUrl))
                                .route("ProfileMs", r -> r
                                                .path("/profile/**")
                                                .filters(f -> f
                                                                .filter(tokenFilter.apply(new TokenFilter.Config()))
                                                                .dedupeResponseHeader("Access-Control-Allow-Origin",
                                                                                "RETAIN_UNIQUE")
                                                                .dedupeResponseHeader(
                                                                                "Access-Control-Allow-Credentials",
                                                                                "RETAIN_UNIQUE"))
                                                .uri(profileMsUrl))

                                .route("AppointmentMS", r -> r
                                                .path("/appointment/**")
                                                .filters(f -> f
                                                                .filter(tokenFilter.apply(new TokenFilter.Config()))
                                                                .dedupeResponseHeader("Access-Control-Allow-Origin",
                                                                                "RETAIN_UNIQUE")
                                                                .dedupeResponseHeader(
                                                                                "Access-Control-Allow-Credentials",
                                                                                "RETAIN_UNIQUE"))
                                                .uri(appointmentMsUrl))
                                .route("PharmacyMS", r -> r
                                                .path("/pharmacy/**")
                                                .filters(f -> f
                                                                .filter(tokenFilter.apply(new TokenFilter.Config()))
                                                                .dedupeResponseHeader("Access-Control-Allow-Origin",
                                                                                "RETAIN_UNIQUE")
                                                                .dedupeResponseHeader(
                                                                                "Access-Control-Allow-Credentials",
                                                                                "RETAIN_UNIQUE"))
                                                .uri(pharmacyMsUrl))
                                .route("MediaMS", r -> r
                                                .path("/media/**")
                                                .filters(f -> f
                                                                .filter(tokenFilter.apply(new TokenFilter.Config()))
                                                                .dedupeResponseHeader("Access-Control-Allow-Origin",
                                                                                "RETAIN_UNIQUE")
                                                                .dedupeResponseHeader(
                                                                                "Access-Control-Allow-Credentials",
                                                                                "RETAIN_UNIQUE"))
                                                .uri(mediaMsUrl))

                                .build();

        }
}