// Each connection is a logical handoff. Paths may traverse the same component twice.
type Step = [number, string];
type Part = [string, string, string];
type Blueprint = { parts: Part[]; edges: [number, number][]; steps: Step[] };
const ui: Part = [
  "Frontend",
  "React",
  "Displays the working view and sends user actions to the API.",
];
const express: Part = [
  "REST API",
  "Express · Node.js",
  "Routes HTTP requests and returns structured responses to the browser.",
];
const mongo: Part = [
  "Documents",
  "MongoDB",
  "Stores application records and retrieves them for authorized requests.",
];
export const maps: Blueprint[] = [
  {
    parts: [
      ui,
      [
        "Service layer",
        "NestJS",
        "Coordinates business rules and REST endpoints.",
      ],
      [
        "Access rules",
        "Role and record scope",
        "Restricts records to the relevant tenant and user.",
      ],
      [
        "Data layer",
        "TypeORM · PostgreSQL",
        "Maps permitted CRM data to relational records.",
      ],
      ["Reporting", "Sales analytics", "Groups deal data into a forecast."],
      ["CRM assistant", "Groq", "Summarizes permitted customer context."],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [3, 5],
    ],
    steps: [
      [0, "A user requests a sales forecast."],
      [1, "The service receives the requested period."],
      [2, "Access rules scope the request."],
      [3, "Read permitted deal records."],
      [4, "Calculate weighted pipeline totals."],
      [3, "Return the aggregated values."],
      [2, "Keep the response within the authorized scope."],
      [1, "Prepare the report response."],
      [0, "Display the forecast."],
    ],
  },
  {
    parts: [
      ui,
      express,
      [
        "Access",
        "JWT · ownership",
        "Verifies the user and checks repository ownership before reading private context.",
      ],
      [
        "Import",
        "GitHub · upload",
        "Accepts repository input and prepares files for analysis.",
      ],
      [
        "Repository store",
        "MongoDB",
        "Keeps repository records and chat sessions.",
      ],
      [
        "Analysis",
        "Node.js",
        "Examines files and dependency relationships for the workflow.",
      ],
      ["Workflow", "React Flow", "Displays connected nodes in the workspace."],
      [
        "Context",
        "Repository retrieval",
        "Selects relevant code for a question within a prompt budget.",
      ],
      [
        "Answer",
        "Groq",
        "Uses the selected context to generate a streamed answer.",
      ],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [2, 4],
      [4, 7],
      [7, 8],
      [8, 1],
    ],
    steps: [
      [0, "Ask a question about an imported repository."],
      [1, "Route the chat request."],
      [2, "Verify identity and ownership."],
      [4, "Load the authorized repository."],
      [7, "Select relevant files within the available prompt budget."],
      [8, "Generate an answer using the selected code."],
      [1, "Stream the answer through the chat API."],
      [0, "Render the answer in the workspace."],
    ],
  },
  {
    parts: [
      ui,
      express,
      [
        "Access",
        "JWT · upload ownership",
        "Checks the signed-in user and ownership of existing uploads.",
      ],
      ["Upload", "Multipart upload", "Accepts the document for processing."],
      ["PDF text", "PDF.js", "Extracts available text from PDF pages."],
      ["Image text", "OCR", "Reads text from image-based input."],
      mongo,
      [
        "Language model",
        "Groq",
        "Processes selected document text for the requested study task.",
      ],
      ["Summary", "Node.js", "Combines text chunks into a study summary."],
      ["Quiz", "Node.js", "Produces multiple-choice questions for practice."],
      [
        "Document chat",
        "Node.js",
        "Uses relevant document context to answer questions.",
      ],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [3, 5],
      [4, 6],
      [5, 6],
      [2, 6],
      [6, 7],
      [7, 8],
      [7, 9],
      [7, 10],
      [8, 1],
    ],
    steps: [
      [0, "Select a previously uploaded document."],
      [1, "Request a summary via the API."],
      [2, "Verify the document belongs to this user."],
      [6, "Load the extracted text."],
      [7, "Process document chunks with the language model."],
      [8, "Assemble the summary."],
      [1, "Send the result to the client."],
      [0, "Display the summary."],
    ],
  },
  {
    parts: [
      ui,
      express,
      [
        "Permissions",
        "JWT · project roles",
        "Checks project membership and the role needed for a task action.",
      ],
      [
        "Task service",
        "Node.js",
        "Validates task and project relationships before updating work.",
      ],
      mongo,
      [
        "Activity",
        "Activity records",
        "Records issue changes in project history.",
      ],
      ["Progress", "Project metrics", "Recalculates progress from task state."],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [3, 5],
      [3, 6],
    ],
    steps: [
      [0, "Move a task to a new status."],
      [1, "Receive the task update."],
      [2, "Check the project role."],
      [3, "Apply the requested status."],
      [4, "Save the updated task."],
      [3, "Prepare the updated record."],
      [2, "Return the permitted result."],
      [1, "Respond to the update request."],
      [0, "Refresh the board."],
    ],
  },
];
