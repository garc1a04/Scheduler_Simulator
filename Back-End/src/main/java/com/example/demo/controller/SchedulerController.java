package com.example.demo.controller;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.service.CfsScheduler;
import com.example.demo.service.RRScheduler;
import com.example.demo.SchedulerApplication;
import com.example.demo.model.Process;

@RestController
@RequestMapping("/api/scheduler")
public class SchedulerController {

    private final SchedulerApplication schedulerApplication;

 @Autowired
 private CfsScheduler cfsScheduler;
 @Autowired
 private RRScheduler rrScheduler;

    SchedulerController(SchedulerApplication schedulerApplication) {
        this.schedulerApplication = schedulerApplication;
    }

 @PostMapping("/simulate")
 public ResponseEntity simulate(@RequestBody Map<String, Object> body) {
     String type = (String) body.get("type");
     List<Map<String, Object>> processList = (List<Map<String, Object>>) body.get("processes");
     
     List<Process> processes = processList.stream().map(p -> {
         Process proc = new Process();
         proc.setName((String) p.get("name"));
         proc.setArrivalTime((int) p.get("arrivalTime"));
         proc.setBurstTime((int) p.get("burstTime"));
         return proc;
     }).collect(Collectors.toList());
     
     
     if (type.equalsIgnoreCase("CFS"))
         return ResponseEntity.ok(cfsScheduler.simulate(processes));
     else
         return ResponseEntity.ok(rrScheduler.simulate(processes, (int) body.get("quantum")));
 }
}