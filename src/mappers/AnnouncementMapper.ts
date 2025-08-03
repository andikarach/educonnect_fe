
        import { ApiAnnouncement } from "@/types/apiTypes";
        import { Announcement } from "@/types/Announcement";

        export const mapApiToAnnouncement = (data: ApiAnnouncement): Announcement => ({
            announcementId: data.id,
            announcementName: data.name,
        });
  