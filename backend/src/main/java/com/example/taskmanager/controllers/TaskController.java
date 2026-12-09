package com.example.taskmanager.controllers;

import com.example.taskmanager.models.Task;
import com.example.taskmanager.repositories.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;
import tools.jackson.databind.node.ObjectNode;

@RestController
@RequestMapping("/tasks")
@CrossOrigin(origins = "http://localhost:5173", allowedHeaders = "*")
public class TaskController {

    @Autowired
    private TaskRepository taskRepository;

    @GetMapping()
    public ResponseEntity<JsonNode> getTasks(@RequestParam int page, @RequestParam int limit) {
        ObjectNode response = new ObjectMapper().createObjectNode();

        try {
            Pageable elementsByPage = PageRequest.of(page, limit);

            Page<Task> taskList = taskRepository.findAll(elementsByPage);

            response.putPOJO("data", taskList.getContent());
            response.put("pages", taskList.getTotalPages());
            response.put("total", taskList.getTotalElements());
            response.put("next", taskList.hasNext());
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            e.printStackTrace();
            response.put("message", "An error occurred");
            return ResponseEntity.internalServerError().body(response);
        }
    }

    @PostMapping()
    public ResponseEntity<String> createTask(@RequestBody ObjectNode requestBody) {

        try {
            String title = requestBody.findPath("title").asString();
            String description = requestBody.findPath("description").asString();

            if (title == null || title.isEmpty()) {
                return ResponseEntity.internalServerError().body("Title is required");
            }

            if (taskRepository.findByTitle(title) != null) {
                return ResponseEntity.internalServerError().body("Task title already exists");
            }

            Task task = new Task();
            task.setTitle(title);
            task.setDescription(description);
            taskRepository.save(task);

            return ResponseEntity.ok("Task created successfully");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body("Task created successfully");
        }
    }
}
