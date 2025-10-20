package com.example.demo.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import java.util.Queue;

import org.springframework.stereotype.Service;

import com.example.demo.model.Process;

@Service
public class RRScheduler {
	
	public List<Map<String, Object>> simulate(List<Process> processes, int quantum) {
        
		Queue<Process> queue = new LinkedList<>(processes);
        List<Map<String, Object>> gantt = new ArrayList<>();

        int currentTime = 0;

        while (!queue.isEmpty()) {
        	Process p = queue.poll();
        	
            int executionTime = Math.min(p.getBurstTime(), quantum);
            int start = currentTime;
            int end = currentTime + executionTime;
            currentTime = end;

            Map<String, Object> entry = new HashMap<>();
            entry.put("process", p.getName());
            entry.put("start", start);
            entry.put("end", end);
            gantt.add(entry);

            if (p.getBurstTime() > quantum) {
                p.setBurstTime(p.getBurstTime() - quantum);
                queue.add(p);
            }
        }

        return gantt;
    }
}