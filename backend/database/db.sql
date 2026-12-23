-- =============================================================================
-- ******************************** Users Table ********************************
-- =============================================================================
CREATE TABLE users(
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(150) NOT NULL,
    email VARCHAR(254) NOT NULL,
    phone VARCHAR(16) NOT NULL,
    profile_pic VARCHAR(150) NULL,
    password_hash VARCHAR(255) NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    last_seen TIMESTAMP NULL DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT uq_username UNIQUE (username),
    CONSTRAINT uq_email UNIQUE (email),
    CONSTRAINT uq_phone UNIQUE (phone)
);

-- =============================================================================
-- ******************************* Contact Table *******************************
-- =============================================================================
CREATE TABLE user_contact(
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    contact_id BIGINT UNSIGNED NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_contact_user FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_user_contact FOREIGN KEY(contact_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT uq_user_contact UNIQUE(user_id, contact_id),
    CONSTRAINT chk_self_contact CHECK(user_id <> contact_id)
);


-- =============================================================================
-- ******************************* Message Table *******************************
-- =============================================================================
CREATE TABLE messages(
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    sender_id BIGINT UNSIGNED NOT NULL,
    receiver_id BIGINT UNSIGNED NOT NULL,
    message TEXT NOT NULL,
    msg_status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, 
    CONSTRAINT fk_sender_id FOREIGN KEY(sender_id) REFERENCES users(id),
    CONSTRAINT fk_receiver_id FOREIGN KEY(receiver_id) REFERENCES users(id),
    CONSTRAINT chk_msg_status CHECK(msg_status IN ('PENDING', 'DELIVERED'))

);

-- =============================================================================
-- ***************************** Attachment Table ******************************
-- =============================================================================
CREATE TABLE attachment(
    id INT AUTO_INCREMENT PRIMARY KEY,
    msg_id INT NOT NULL,
    attachment VARCHAR(300),
    created_at TIMESTAMP DEFAULT TIMESTAMP
);