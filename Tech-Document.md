# Technical Design Document: Daily App Next Steps

## 1. Introduction
This document outlines the next steps for the Daily App, focusing on the implementation of the report generation feature and the development of a new frontend. The goal is to provide a structured way to track daily activities and generate AI-powered stand-up reports.

## 2. Backend Evolution

### 2.1 Daily-Mesh-DTO Structure
The `Daily-Mesh-DTO` is the core data structure that aggregates all activities for a specific date range (primarily the previous day).

```csharp
public record DailyMeshDto(
    DateTime Date,
    IReadOnlyCollection<TaskSummaryDto> Tasks,
    IReadOnlyCollection<BlockerResponse> ActiveBlockers,
    IReadOnlyCollection<NoteResponse> KeyNotes);

public record TaskSummaryDto(
    int Id,
    string Title,
    DailyTaskStatus Status,
    IReadOnlyCollection<SubTaskSummaryDto> SubTasks,
    IReadOnlyCollection<BlockerResponse> Blockers,
    IReadOnlyCollection<NoteResponse> Notes);

public record SubTaskSummaryDto(
    string Title,
    bool IsCompleted,
    DateTime? CompletedAt);
```

> **Note:** `BlockerResponse` and `NoteResponse` refer to the existing records in `Daily_App.Contracts.Responses`.

### 2.2 Report Generation Endpoint
**Endpoint:** `GET /reports/generate-daily`
**Parameters:** `date` (optional, defaults to yesterday)
**Behavior:**
1. Fetch all `TaskItems` that were updated or created on the target date.
2. Include their `SubTasks`, `Blockers`, and `Notes`.
3. Filter `SubTasks` to show what was completed vs. what is pending.
4. Aggregates this into the `DailyMeshDto`.
5. (Phase 2) Send this DTO to an AI Service (e.g., OpenAI/Azure OpenAI) with a specific prompt to generate a formatted Daily Stand-up report.

### 2.3 AI Integration Layer
- Create an `IReportGenerator` service.
- Implement an `AiReportGenerator` using a library like Semantic Kernel or LangChain.net.
- Store the generated report in a new `DailyReports` table for history.

---

## 3. Frontend Development (New)

### 3.1 Technology Stack Recommendation
- **Framework:** React or Vue.js (for high interactivity).
- **Styling:** Tailwind CSS (for rapid UI development).
- **State Management:** TanStack Query (React Query) for efficient API data fetching and caching.
- **Component Library:** Shadcn/ui or Headless UI.

### 3.2 Key Views
1. **Daily Dashboard:**
   - A list of today's tasks.
   - Quick actions to add subtasks, blockers, or notes.
   - Status indicators (TODO, IN_PROGRESS, BLOCKED, etc.).
2. **Task Detail View:**
   - Deep dive into a single task with its timeline.
   - Management of blockers and notes.
3. **Report View:**
   - A "Generate Daily Stand-up" button.
   - A markdown preview of the AI-generated report.
   - Copy-to-clipboard functionality.

### 3.3 Frontend Requirements
- **Responsive Design:** Must work well on mobile for quick updates.
- **Offline Support (Optional):** Consider PWA capabilities for logging notes without an immediate connection.

---

## 4. Implementation Roadmap

### Phase 1: Backend Reporting Foundation
- [x] Implement `DailyMeshDto` and the logic to gather data by date.
- [x] Create `ReportsController` with the `/reports/generate-daily` endpoint.
- [x] Add date filtering logic to the `ReportService`.
- [x] Implement unit and integration tests for report generation.

### Phase 2: Frontend MVP
- [ ] Initialize frontend project (React + Vite + Tailwind).
- [ ] Implement Task CRUD and Status management UI.
- [ ] Add Blocker and Note management within the task context.
- [ ] Implement Dashboard with "Report Generation" quick-access.

### Phase 3: AI Integration & Polish
- [ ] Integrate AI service (OpenAI/Azure) for report text generation.
- [ ] Add "Review & Edit" flow for the generated report in the UI.
- [ ] Implement user settings for AI prompt customization.
- [ ] Persistent storage for generated historical reports.

## 5. Summary of Next Steps
1. **Frontend Project Setup:** Choose a stack and initialize the UI.
2. **Dashboard UI:** Start building the interface to interact with existing Task/Report endpoints.
3. **AI Prompt Engineering:** Define the prompt that converts `DailyMeshDto` into a professional stand-up report.
