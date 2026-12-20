-- =============================================================================
-- ******************************** Users Table ********************************
-- =============================================================================
CREATE TABLE users(
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(150) NOT NULL,
    email VARCHAR(254) NOT NULL,
    phone VARCHAR(16) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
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
    CONSTRAINT fk_user_contact FOREIGN KEY(user_id, contact_id) REFERENCES users(id) 
);


-- =============================================================================
-- ******************************* Message Table *******************************
-- =============================================================================
CREATE TABLE messages(
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    sender_id BIGINT UNSIGNED NOT NULL,
    reveiver_id BIGINT UNSIGNED NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, 
    FOREIGN KEY(sender_id) REFERENCES users(id),
    FOREIGN KEY(sender_id) REFERENCES users(id)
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