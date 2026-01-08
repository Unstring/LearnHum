package com.example.config;

import com.example.security.CustomUserDetailsService;
import com.example.security.JwtAuthenticationEntryPoint;
import com.example.security.JwtAuthenticationFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity(prePostEnabled = true)
@RequiredArgsConstructor
public class SecurityConfig {

    private final CustomUserDetailsService userDetailsService;
    private final JwtAuthenticationEntryPoint authenticationEntryPoint;
    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .csrf(AbstractHttpConfigurer::disable)
            .cors(cors -> cors.configurationSource(request -> {
                var corsConfig = new org.springframework.web.cors.CorsConfiguration();
                corsConfig.addAllowedOrigin("http://localhost:5173");
                corsConfig.addAllowedOrigin("http://localhost:3000");
                corsConfig.addAllowedOrigin("http://localhost:8080");
                corsConfig.addAllowedMethod("*");
                corsConfig.addAllowedHeader("*");
                corsConfig.setAllowCredentials(true);
                return corsConfig;
            }))
            .exceptionHandling(ex -> ex.authenticationEntryPoint(authenticationEntryPoint))
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                // Public endpoints
                .requestMatchers("/api/v1/auth/**").permitAll()
                .requestMatchers("/api/v1/public/**").permitAll()
                // Home page endpoint
                .requestMatchers(HttpMethod.GET, "/api/v1/home").permitAll()
                // Status endpoint
                .requestMatchers(HttpMethod.GET, "/api/v1/status").permitAll()
                // Blog endpoints (public read)
                .requestMatchers(HttpMethod.GET, "/api/v1/blog/**").permitAll()
                .requestMatchers(HttpMethod.POST, "/api/v1/blog/posts/*/view").permitAll()
                // Forum endpoints (public read)
                .requestMatchers(HttpMethod.GET, "/api/v1/forum/**").permitAll()
                .requestMatchers(HttpMethod.POST, "/api/v1/forum/topics/*/view").permitAll()
                // Help center endpoints (public read)
                .requestMatchers(HttpMethod.GET, "/api/v1/help/**").permitAll()
                .requestMatchers(HttpMethod.POST, "/api/v1/help/articles/*/view").permitAll()
                .requestMatchers(HttpMethod.POST, "/api/v1/help/articles/*/feedback").permitAll()
                // Documentation endpoints (public read)
                .requestMatchers(HttpMethod.GET, "/api/v1/docs/**").permitAll()
                // Career application endpoint (public)
                .requestMatchers(HttpMethod.POST, "/api/v1/careers/apply").permitAll()
                // Job postings endpoints (public read)
                .requestMatchers(HttpMethod.GET, "/api/v1/jobs/**").permitAll()
                // Press releases endpoints (public read)
                .requestMatchers(HttpMethod.GET, "/api/v1/press/**").permitAll()
                .requestMatchers(HttpMethod.POST, "/api/v1/press/*/view").permitAll()
                // Legal pages endpoints (public read)
                .requestMatchers(HttpMethod.GET, "/api/v1/legal/**").permitAll()
                // Course public endpoints (list, fetch, search, filter)
                .requestMatchers(HttpMethod.GET, "/api/v1/courses/list").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/v1/courses/fetch/**").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/v1/courses/search").permitAll()
                .requestMatchers(HttpMethod.POST, "/api/v1/courses/filter").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/v1/categories/**").permitAll()
                // Subscription plans public endpoints
                .requestMatchers(HttpMethod.GET, "/api/v1/subscriptions/plans/**").permitAll()
                // Organization public endpoints
                .requestMatchers(HttpMethod.GET, "/api/v1/organizations/fetch/slug/**").permitAll()
                // Permissions list (for role creation UI)
                .requestMatchers(HttpMethod.GET, "/api/v1/roles/permissions/**").permitAll()
                // Swagger/OpenAPI
                .requestMatchers("/swagger-ui/**", "/api-docs/**", "/swagger-ui.html").permitAll()
                // Actuator
                .requestMatchers("/actuator/health", "/actuator/info").permitAll()
                // Admin endpoints
                .requestMatchers("/api/v1/admin/**").hasRole("ADMIN")
                .requestMatchers("/api/v1/roles/system/**").hasRole("ADMIN")
                .requestMatchers("/api/v1/roles/assign").hasRole("ADMIN")
                .requestMatchers(HttpMethod.DELETE, "/api/v1/roles/remove/**").hasRole("ADMIN")
                // Instructor endpoints
                .requestMatchers("/api/v1/instructor/**").hasAnyRole("INSTRUCTOR", "ADMIN")
                // All other requests require authentication
                .anyRequest().authenticated()
            )
            .authenticationProvider(authenticationProvider())
            .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public AuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider authProvider = new DaoAuthenticationProvider();
        authProvider.setUserDetailsService(userDetailsService);
        authProvider.setPasswordEncoder(passwordEncoder());
        return authProvider;
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder(12);
    }
}
