
        import { ApiAssignmentSubmission } from "@/types/apiTypes";
        import { AssignmentSubmission } from "@/types/AssignmentSubmission";

        export const mapApiToAssignmentSubmission = (data: ApiAssignmentSubmission): AssignmentSubmission => ({
            assignmentSubmissionId: data.id,
            assignmentSubmissionName: data.name,
        });
  