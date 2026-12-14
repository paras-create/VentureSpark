package com.venturespark;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class PreviewSecurity {
    @Bean
    @Profile("render")
    SecurityFilterChain hostedSecurityChain(HttpSecurity http) throws Exception {
        return http.authorizeHttpRequests(auth -> auth
                    .requestMatchers("/healthz", "/error").permitAll()
                    .anyRequest().authenticated())
                .formLogin(form -> form.defaultSuccessUrl("/", true))
                .httpBasic(Customizer.withDefaults())
                .build();
    }

    @Bean
    @Profile("render")
    PasswordEncoder previewPasswordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    @Profile("render")
    InMemoryUserDetailsManager previewUsers(
            @Value("${VENTURESPARK_PREVIEW_PASSWORD:}") String password, PasswordEncoder encoder) {
        if (!password.matches("[!-~]{24,72}")) {
            throw new IllegalStateException("Set VENTURESPARK_PREVIEW_PASSWORD to a strong password.");
        }
        return new InMemoryUserDetailsManager(User.withUsername("venturespark")
                .password(encoder.encode(password)).roles("PREVIEW").build());
    }

    @Bean
    @Profile("!render")
    SecurityFilterChain localSecurity(HttpSecurity http) throws Exception {
        return http.authorizeHttpRequests(auth -> auth.anyRequest().permitAll())
                .csrf(csrf -> csrf.disable()).build();
    }
}
