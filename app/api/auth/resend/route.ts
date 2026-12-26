import { enroll } from "../_enroll";
export function POST(request: Request) { return enroll(request, "resend"); }
