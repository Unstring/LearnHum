package com.example.entity.enums;

public enum AuditAction {
    // CRUD Operations
    CREATE,
    READ,
    UPDATE,
    DELETE,
    
    // Auth Operations
    LOGIN,
    LOGOUT,
    LOGIN_FAILED,
    PASSWORD_CHANGE,
    PASSWORD_RESET,
    
    // User Operations
    REGISTER,
    VERIFY_EMAIL,
    ENABLE,
    DISABLE,
    BAN,
    UNBAN,
    
    // Role Operations
    ROLE_ASSIGN,
    ROLE_REMOVE,
    
    // Organization Operations
    ORG_CREATE,
    ORG_UPDATE,
    ORG_DELETE,
    MEMBER_INVITE,
    MEMBER_JOIN,
    MEMBER_REMOVE,
    MEMBER_ROLE_CHANGE,
    
    // Course Operations
    PUBLISH,
    UNPUBLISH,
    ARCHIVE,
    ENROLL,
    UNENROLL,
    
    // Subscription Operations
    SUBSCRIBE,
    CANCEL_SUBSCRIPTION,
    RENEW_SUBSCRIPTION,
    
    // Payment Operations
    PAYMENT_SUCCESS,
    PAYMENT_FAILED,
    REFUND,
    
    // System Operations
    SETTINGS_CHANGE,
    EXPORT,
    IMPORT,
    BULK_OPERATION
}
