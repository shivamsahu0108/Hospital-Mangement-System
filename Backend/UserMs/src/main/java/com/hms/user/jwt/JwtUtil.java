package com.hms.user.jwt;

import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;

@Component
public class JwtUtil {

    private static final long JWT_TOKEN_VALIDITY = 24 * 60 * 60L; // 24 hours

    private static final String SECRET_KEY = "1a40d96ab7902b946e3542da889568fed89f2183f7fc97ec2d47b98ec1ce9ae807cc90a928bb5082102f9e26e39af63be50f045f6df827652d4626e595dcafc2";

    private final Key key = Keys.hmacShaKeyFor(SECRET_KEY.getBytes(StandardCharsets.UTF_8));

    public String generateToken(UserDetails userDetails) {

        CustomUserDetails user = (CustomUserDetails) userDetails;

        Map<String, Object> claims = new HashMap<>();
        claims.put("id", user.getId());
        claims.put("email", user.getEmail());
        claims.put("name", user.getName());
        claims.put("role", user.getRole());
        claims.put("profileId", user.getProfileId());

        return Jwts.builder()
                .setClaims(claims)
                .setSubject(userDetails.getUsername())
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(
                        new Date(System.currentTimeMillis() + JWT_TOKEN_VALIDITY * 1000)) //
                .signWith(key, SignatureAlgorithm.HS512)
                .compact();
    }
}