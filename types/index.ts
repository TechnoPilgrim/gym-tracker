// A single gym machine record stored on the device
export interface GymMachine {
  id: string;          // Extracted from QR code URL — stable unique key
  name: string;        // Human-readable machine name e.g. "Leg Press"
  workingWeight: number; // In lbs, editable in +/- 5 increments
  isAssist?: boolean;  // Assist machine (e.g. Chin / Dip Assist): more weight = easier.
                       // Optional so records saved before this field existed still load;
                       // missing means "not assist".
}

// Derived at display time — never stored
export interface MachineDisplay extends GymMachine {
  warmupPercent: number; // 70 for normal machines, 130 for assist machines
  warmupWeight: number;  // workingWeight × warmupPercent, rounded to nearest 5 lbs, read-only
}
