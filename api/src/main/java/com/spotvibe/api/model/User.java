package com.spotvibe.api.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDateTime;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 50)
    private String username;

    @Column(nullable = false, unique = true, length = 254)
    private String email;

    @Column(nullable = false, length = 512)
    private String password;

    @Column(nullable = false)
    private Boolean tosAccepted;

    @Column(nullable = false)
    private Boolean privacyAccepted;

    @Column(nullable = false)
    private LocalDateTime consentedAt;

    @Column(length = 50)
    private String nickname;

    @Column(length = 500)
    private String avatarUrl;

    protected User() {
    }

    public User(String username, String email, String password, Boolean tosAccepted,
                Boolean privacyAccepted, LocalDateTime consentedAt) {
        this.username = username;
        this.email = email;
        this.password = password;
        this.tosAccepted = tosAccepted;
        this.privacyAccepted = privacyAccepted;
        this.consentedAt = consentedAt;
    }

    public void updateProfile(String nickname, String email) {
        this.nickname = nickname;
        this.email = email;
    }

    public void setAvatarUrl(String avatarUrl) { this.avatarUrl = avatarUrl; }

    public Long getId() { return id; }
    public String getUsername() { return username; }
    public String getNickname() { return nickname; }
    public String getEmail() { return email; }
    public String getPassword() { return password; }
    public String getAvatarUrl() { return avatarUrl; }
    public Boolean getTosAccepted() { return tosAccepted; }
    public Boolean getPrivacyAccepted() { return privacyAccepted; }
    public LocalDateTime getConsentedAt() { return consentedAt; }
}
