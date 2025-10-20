package com.example.demo.service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;
import com.example.demo.model.Process;

@Service
public class CfsScheduler {
	
	public List<Map<String, Object>> simulate(List<Process> processes) {
        processes.sort(Comparator.comparingInt(Process::getArrivalTime));
        
        int currentTime = 0;
        List<Map<String, Object>> gantt = new ArrayList<>();

        while (!processes.isEmpty()) {
            Process p = processes.remove(0);
            int start = currentTime;
            int end = currentTime + p.getBurstTime();
            currentTime = end;

            Map<String, Object> entry = new HashMap<>();
            entry.put("process", p.getName());
            entry.put("start", start);
            entry.put("end", end);
            gantt.add(entry);
        }

        return gantt;
    }
}