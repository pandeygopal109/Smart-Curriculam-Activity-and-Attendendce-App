import { ClassSession, RosterUpdateEvent, StudentAttendance } from "@/lib/types";
import { EventEmitter } from "events";
import { customAlphabet } from "nanoid";

const nanoid = customAlphabet("0123456789abcdefghijklmnopqrstuvwxyz", 12);

class AttendanceStore {
  private sessions: Map<string, ClassSession> = new Map();
  private emitter = new EventEmitter();

  createSession(params: Omit<ClassSession, "roster" | "createdAt" | "sessionId"> & { sessionId?: string }): ClassSession {
    const sessionId = params.sessionId ?? nanoid();
    const session: ClassSession = {
      sessionId,
      course: params.course,
      teacher: params.teacher,
      room: params.room,
      startTime: params.startTime,
      endTime: params.endTime,
      roster: {},
      createdAt: Date.now(),
    };
    this.sessions.set(sessionId, session);
    this.emitRoster(sessionId);
    return session;
  }

  getSession(sessionId: string): ClassSession | undefined {
    return this.sessions.get(sessionId);
  }

  upsertAttendance(sessionId: string, attendance: StudentAttendance): { created: boolean; session?: ClassSession } {
    const session = this.sessions.get(sessionId);
    if (!session) return { created: false };
    const exists = Boolean(session.roster[attendance.studentId]);
    session.roster[attendance.studentId] = attendance;
    this.emitRoster(sessionId);
    return { created: !exists, session };
  }

  onRoster(sessionId: string, listener: (event: RosterUpdateEvent) => void) {
    this.emitter.on(this.key(sessionId), listener);
  }

  offRoster(sessionId: string, listener: (event: RosterUpdateEvent) => void) {
    this.emitter.off(this.key(sessionId), listener);
  }

  emitRoster(sessionId: string) {
    const session = this.sessions.get(sessionId);
    if (!session) return;
    const rosterArray = Object.values(session.roster).sort((a, b) => a.checkedInAt - b.checkedInAt);
    const event: RosterUpdateEvent = {
      type: "roster",
      sessionId,
      roster: rosterArray,
      counts: { total: rosterArray.length },
    };
    this.emitter.emit(this.key(sessionId), event);
  }

  private key(sessionId: string) {
    return `roster:${sessionId}`;
  }
}

// Single in-memory instance for the server process
export const store = new AttendanceStore();
