

package com.case_managment_system.security;

import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.*;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.*;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.*;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.*;

import java.util.List;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthEntryPoint jwtEntry;
    private final CompositeUserDetailsService userDetailsSvc;
    private final JwtService jwtService;

    @Bean
    public JwtAuthenticationFilter jwtFilter() {
        return new JwtAuthenticationFilter(jwtService, userDetailsSvc);
    }

    @Bean
    public AuthenticationManager authManager(AuthenticationConfiguration cfg) throws Exception {
        return cfg.getAuthenticationManager();
    }

    @Bean
    public DaoAuthenticationProvider authProvider() {
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider();
        provider.setUserDetailsService(userDetailsSvc);
        provider.setPasswordEncoder(passwordEncoder());
        return provider;
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .cors().and()
            .csrf().disable()
            .exceptionHandling().authenticationEntryPoint(jwtEntry).and()
            .sessionManagement().sessionCreationPolicy(SessionCreationPolicy.STATELESS).and()
            .authorizeHttpRequests(auth -> auth

                // Public endpoints
                .requestMatchers(
                    "/api/register",
                    "/api/login",
                    "/api/judge/register",
                    "/api/judge/login",
                    "/case/**",
                    "/api/districts/**",
                    "/api/courts/**",
                    "/api/cases/by-court/**",
                    "/api/events",
                   "/api/chowki/**",
                   "/api/users",
                   "/api/count",
                   "/api/thana/**",
                   "/api/officer/**",
                   "/api/location_for_thana/**",
                   "/api/notifications/**",
                   "/api/arrest-orders/**",
                   "/api/register-officer",
                   "/api/investigations/**"
                ).permitAll()

                // Allow preflight requests for CORS
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                // Case-specific access
                .requestMatchers(HttpMethod.POST, "/api/cases").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/cases").hasRole("JUDGE")
                // .requestMatchers(HttpMethod.PATCH, "/api/cases/{caseId}/status").hasRole("JUDGE")
                .requestMatchers("/api/cases/**").authenticated()
                .requestMatchers(HttpMethod.GET, "/api/cases/by-user").authenticated()
                .requestMatchers(HttpMethod.GET, "/api/hearings/user").authenticated()
                .requestMatchers("/api/profile/image**").permitAll()  // Allow unauthenticated access to image endpoint

                // User and admin access
                .requestMatchers("/api/users").hasRole("ADMIN")
                .requestMatchers(HttpMethod.POST, "/api/cases/**").authenticated()
                .requestMatchers("/api/documents/**").authenticated()
                .requestMatchers("/api/judgment/**").authenticated()
                .requestMatchers("/api/doc/**").authenticated()

                .requestMatchers("/api/judgments/user").authenticated()
                .requestMatchers(
                    "/api/profile/image/**",
                    "/uploads/**",
                    "/api/profile/me",
                    "/api/profile/user/**"
                ).permitAll()




                // Hearings - only judges can modify
                .requestMatchers(HttpMethod.POST, "/api/hearings").hasRole("JUDGE")
                .requestMatchers(HttpMethod.PUT, "/api/hearings/**").hasRole("JUDGE")
                .requestMatchers(HttpMethod.DELETE, "/api/hearings/**").hasRole("JUDGE")


                // All other requests require authentication
                .anyRequest().authenticated()
            )
            .authenticationProvider(authProvider())
            .addFilterBefore(jwtFilter(), UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of("http://localhost:5173")); // frontend origin
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"));
        config.setAllowedHeaders(List.of("Authorization", "Content-Type"));
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }

}
