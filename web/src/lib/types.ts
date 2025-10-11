export type StudentAttendance = {
  studentId: string;
  name: string;
  deviceId?: string;
  checkedInAt: number; // epoch ms
};

export type ClassSession = {
  sessionId: string;
  course: string;
  teacher: string;
  room?: string;
  startTime: number; // epoch ms
  endTime?: number; // epoch ms
  roster: Record<string, StudentAttendance>;
  createdAt: number; // epoch ms
};

export type RosterUpdateEvent = {
  type: "roster";
  sessionId: string;
  roster: StudentAttendance[];
  counts: { total: number };
};

export type CheckInRequest = {
  token: string;
  studentId: string;
  name: string;
  deviceId?: string;
};

export type CreateSessionRequest = {
  course: string;
  teacher: string;
  room?: string;
  startTime?: number;
};
