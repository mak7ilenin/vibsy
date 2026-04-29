package com.example.web;

import org.springframework.boot.SpringApplication;

import com.example.web.WebApplication;

public class TestWebApplication {

    public static void main(String[] args) {
        SpringApplication.from(WebApplication::main).with(TestcontainersConfiguration.class).run(args);
    }

}