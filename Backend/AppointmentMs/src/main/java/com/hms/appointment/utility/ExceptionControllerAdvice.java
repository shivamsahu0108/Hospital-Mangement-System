package com.hms.appointment.utility;

import jakarta.validation.ConstraintViolation;
import jakarta.validation.ConstraintViolationException;
import org.springframework.core.env.Environment;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.ObjectError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.hms.appointment.exception.HmsException;

import java.time.LocalDateTime;
import java.util.stream.Collectors;

@RestControllerAdvice
public class ExceptionControllerAdvice {

        private final Environment environment;

        public ExceptionControllerAdvice(Environment environment) {
                this.environment = environment;
        }

        private HttpStatus resolveStatus(String errorKey) {
                if (errorKey == null || errorKey.isBlank()) {
                        return HttpStatus.INTERNAL_SERVER_ERROR;
                }

                if (errorKey.endsWith("_NOT_FOUND")) {
                        return HttpStatus.NOT_FOUND;
                }
                if (errorKey.endsWith("_ALREADY_EXISTS")) {
                        return HttpStatus.CONFLICT;
                }
                if (errorKey.endsWith("_UNAUTHORIZED") || errorKey.contains("CREDENTIAL")) {
                        return HttpStatus.UNAUTHORIZED;
                }
                return HttpStatus.BAD_REQUEST;
        }

        // Runtime exceptions thrown with known error keys
        @ExceptionHandler(RuntimeException.class)
        public ResponseEntity<ErrorInfo> handleRuntimeException(RuntimeException e) {
                String errorKey = e.getMessage();
                HttpStatus status = resolveStatus(errorKey);

                ErrorInfo error = new ErrorInfo(
                                environment.getProperty(errorKey, errorKey),
                                status.value(),
                                LocalDateTime.now());
                return new ResponseEntity<>(error, status);
        }

        // Generic Exception
        @ExceptionHandler(Exception.class)
        public ResponseEntity<ErrorInfo> handleException(Exception e) {
                ErrorInfo error = new ErrorInfo(
                                environment.getProperty(e.getMessage(),
                                                e.getMessage() != null ? e.getMessage() : "Some error occurred"),
                                HttpStatus.INTERNAL_SERVER_ERROR.value(),
                                LocalDateTime.now());
                return new ResponseEntity<>(error, HttpStatus.INTERNAL_SERVER_ERROR);
        }

        // Custom HMS Exception
        @ExceptionHandler(HmsException.class)
        public ResponseEntity<ErrorInfo> handleHmsException(HmsException e) {
                HttpStatus status = resolveStatus(e.getMessage());

                ErrorInfo error = new ErrorInfo(
                                environment.getProperty(e.getMessage(), e.getMessage()),
                                status.value(),
                                LocalDateTime.now());
                return new ResponseEntity<>(error, status);
        }

        // DTO Validation Errors (@RequestBody)
        @ExceptionHandler(MethodArgumentNotValidException.class)
        public ResponseEntity<ErrorInfo> handleMethodArgumentNotValid(
                        MethodArgumentNotValidException e) {

                String errorMsg = e.getBindingResult()
                                .getAllErrors()
                                .stream()
                                .map(ObjectError::getDefaultMessage)
                                .collect(Collectors.joining(", "));

                ErrorInfo error = new ErrorInfo(
                                errorMsg,
                                HttpStatus.BAD_REQUEST.value(),
                                LocalDateTime.now());

                return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
        }

        // Param / Path Variable Validation Errors
        @ExceptionHandler(ConstraintViolationException.class)
        public ResponseEntity<ErrorInfo> handleConstraintViolation(
                        ConstraintViolationException e) {

                String errorMsg = e.getConstraintViolations()
                                .stream()
                                .map(ConstraintViolation::getMessage)
                                .collect(Collectors.joining(", "));

                ErrorInfo error = new ErrorInfo(
                                errorMsg,
                                HttpStatus.BAD_REQUEST.value(),
                                LocalDateTime.now());

                return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
        }
}