package com.taskflow.task;

// Wariant ćwiczeniowy. Wyłącznie dane syntetyczne.
final class RequestLog {
    static String line(String requestId, int status, String accessToken) {
        return "requestId=" + requestId + " status=" + status + " token=" + accessToken;
    }
}
