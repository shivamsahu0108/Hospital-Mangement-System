package com.hms.gateway.Config;

import com.hms.gateway.Filter.TokenFilter;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class GatewayRoutesConfig {

  private final TokenFilter tokenFilter;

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
                .dedupeResponseHeader("Access-Control-Allow-Origin", "RETAIN_UNIQUE")
                .dedupeResponseHeader("Access-Control-Allow-Credentials", "RETAIN_UNIQUE"))
            .uri("lb://USERMS"))
        .route("ProfileMs", r -> r 
            .path("/profile/**")
            .filters(f -> f
                .filter(tokenFilter.apply(new TokenFilter.Config()))
                .dedupeResponseHeader("Access-Control-Allow-Origin", "RETAIN_UNIQUE")
                .dedupeResponseHeader("Access-Control-Allow-Credentials", "RETAIN_UNIQUE"))
            .uri("lb://PROFILEMS"))
       
        .route("AppointmentMS", r -> r 
            .path("/appointment/**")
            .filters(f -> f
                .filter(tokenFilter.apply(new TokenFilter.Config()))
                .dedupeResponseHeader("Access-Control-Allow-Origin", "RETAIN_UNIQUE")
                .dedupeResponseHeader("Access-Control-Allow-Credentials", "RETAIN_UNIQUE"))
            .uri("lb://APPOINTMENTMS"))
        .build();
  }
}