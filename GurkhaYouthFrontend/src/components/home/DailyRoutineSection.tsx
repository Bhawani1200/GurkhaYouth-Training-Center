import React, { useState } from 'react';

interface RoutineRow {
  sl: string;
  session: string;
  instructor: string;
  venue: string;
  time: string;
}

type DayKey = 'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';

const DAYS: DayKey[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const WEEKLY_ROUTINE: Record<DayKey, RoutineRow[]> = {
  Sunday: [
    { sl: '01', session: 'Morning Roll Call & Warm-Up', instructor: 'Ex-Sgt. Ram Bahadur Gurung', venue: 'Main Training Ground', time: '05:30 AM' },
    { sl: '02', session: '2.4 km Timed Run & Pacing Drill', instructor: 'Ex-Sgt. Ram Bahadur Gurung', venue: 'Pokhara Track Field', time: '06:00 AM' },
    { sl: '03', session: 'Breakfast & Recovery Rest', instructor: 'Hostel Warden', venue: 'Dining Hall', time: '08:00 AM' },
    { sl: '04', session: 'Mathematics & Numerical Reasoning', instructor: 'Dipendra Thapa Magar', venue: '1st Lecture Hall', time: '10:00 AM' },
    { sl: '05', session: 'English Grammar & Comprehension', instructor: 'Dipendra Thapa Magar', venue: '2nd Lecture Hall', time: '11:30 AM' },
    { sl: '06', session: 'Lunch Break & Afternoon Rest', instructor: 'N/A', venue: 'Dining Hall', time: '01:00 PM' },
    { sl: '07', session: 'Heaves, Sit-Ups & Core Conditioning', instructor: 'Suman Pun Magar', venue: 'Obstacle Yard', time: '04:00 PM' }
  ],
  Monday: [
    { sl: '01', session: 'Morning Stretch & Joint Mobility', instructor: 'Suman Pun Magar', venue: 'Main Training Ground', time: '05:30 AM' },
    { sl: '02', session: '25 kg Doko Carry Hill Climb', instructor: 'Ex-Sgt. Ram Bahadur Gurung', venue: 'Hill Trail Route', time: '06:00 AM' },
    { sl: '03', session: 'Breakfast & Hydration Break', instructor: 'Hostel Warden', venue: 'Dining Hall', time: '08:15 AM' },
    { sl: '04', session: 'Logical Reasoning & IQ Drills', instructor: 'Dipendra Thapa Magar', venue: '1st Lecture Hall', time: '10:00 AM' },
    { sl: '05', session: 'Board Interview Confidence Lab', instructor: 'Sub. Maj. (Retd.) Krishna Ale', venue: 'Seminar Room', time: '11:30 AM' },
    { sl: '06', session: 'Lunch Break & Study Hour', instructor: 'N/A', venue: 'Dining Hall', time: '01:00 PM' },
    { sl: '07', session: 'Jerry Can Carry & Grip Strength', instructor: 'Suman Pun Magar', venue: 'Obstacle Yard', time: '04:00 PM' }
  ],
  Tuesday: [
    { sl: '01', session: 'Dynamic Warm-Up & Sprint Starts', instructor: 'Suman Pun Magar', venue: 'Main Training Ground', time: '05:30 AM' },
    { sl: '02', session: '800m Interval Speed Training', instructor: 'Ex-Sgt. Ram Bahadur Gurung', venue: 'Pokhara Track Field', time: '06:00 AM' },
    { sl: '03', session: 'Breakfast & Rest', instructor: 'Hostel Warden', venue: 'Dining Hall', time: '08:00 AM' },
    { sl: '04', session: 'Arithmetic & Word Problems', instructor: 'Dipendra Thapa Magar', venue: '1st Lecture Hall', time: '10:00 AM' },
    { sl: '05', session: 'Nepal Army Loksewa GK & IQ', instructor: 'Sub. Maj. (Retd.) Krishna Ale', venue: '2nd Lecture Hall', time: '11:30 AM' },
    { sl: '06', session: 'Lunch Break & Quiet Reading', instructor: 'N/A', venue: 'Dining Hall', time: '01:00 PM' },
    { sl: '07', session: 'Pull-Ups, Push-Ups & Rope Climb', instructor: 'Ex-Sgt. Ram Bahadur Gurung', venue: 'Gym & Rig Area', time: '04:00 PM' }
  ],
  Wednesday: [
    { sl: '01', session: 'Morning Roll Call & Agility Ladder', instructor: 'Suman Pun Magar', venue: 'Main Training Ground', time: '05:30 AM' },
    { sl: '02', session: 'SPF Agility Circuit & Shuttle Run', instructor: 'Suman Pun Magar', venue: 'Agility Court', time: '06:00 AM' },
    { sl: '03', session: 'Breakfast & Recovery Rest', instructor: 'Hostel Warden', venue: 'Dining Hall', time: '08:00 AM' },
    { sl: '04', session: 'English Essay & Picture Story', instructor: 'Dipendra Thapa Magar', venue: '1st Lecture Hall', time: '10:00 AM' },
    { sl: '05', session: 'Pre-Medical & BMI Screening', instructor: 'Bikram Limbu', venue: 'Assessment Room', time: '11:30 AM' },
    { sl: '06', session: 'Lunch Break & Rest', instructor: 'N/A', venue: 'Dining Hall', time: '01:00 PM' },
    { sl: '07', session: 'Team Command Tasks & Briefing', instructor: 'Sub. Maj. (Retd.) Krishna Ale', venue: 'Main Training Ground', time: '04:00 PM' }
  ],
  Thursday: [
    { sl: '01', session: 'Morning Mobility & Breathing Drills', instructor: 'Ex-Sgt. Ram Bahadur Gurung', venue: 'Main Training Ground', time: '05:30 AM' },
    { sl: '02', session: '5 km Endurance & Stamina Run', instructor: 'Ex-Sgt. Ram Bahadur Gurung', venue: 'Lakeside Route', time: '06:00 AM' },
    { sl: '03', session: 'Breakfast & Rest', instructor: 'Hostel Warden', venue: 'Dining Hall', time: '08:15 AM' },
    { sl: '04', session: 'Timed Math & English Practice Set', instructor: 'Dipendra Thapa Magar', venue: '1st Lecture Hall', time: '10:00 AM' },
    { sl: '05', session: 'One-on-One Mock Interview', instructor: 'Sub. Maj. (Retd.) Krishna Ale', venue: 'Board Room', time: '11:30 AM' },
    { sl: '06', session: 'Lunch Break & Doubt Clearing', instructor: 'N/A', venue: 'Dining Hall', time: '01:00 PM' },
    { sl: '07', session: 'Lower Body & Posture Correction', instructor: 'Suman Pun Magar', venue: 'Gym & Rig Area', time: '04:00 PM' }
  ],
  Friday: [
    { sl: '01', session: 'Full Selection Physical Warm-Up', instructor: 'Ex-Sgt. Ram Bahadur Gurung', venue: 'Main Training Ground', time: '05:30 AM' },
    { sl: '02', session: 'Weekly Physical Assessment Test', instructor: 'All Physical Instructors', venue: 'Pokhara Track Field', time: '06:00 AM' },
    { sl: '03', session: 'Breakfast & Recovery Rest', instructor: 'Hostel Warden', venue: 'Dining Hall', time: '08:30 AM' },
    { sl: '04', session: 'Document Verification & Briefing', instructor: 'Bikram Limbu', venue: 'Seminar Room', time: '10:30 AM' },
    { sl: '05', session: 'General Knowledge & Current Affairs', instructor: 'Dipendra Thapa Magar', venue: '2nd Lecture Hall', time: '11:45 AM' },
    { sl: '06', session: 'Lunch Break & Rest', instructor: 'N/A', venue: 'Dining Hall', time: '01:00 PM' },
    { sl: '07', session: 'Light Stretching & Injury Recovery', instructor: 'Suman Pun Magar', venue: 'Main Training Ground', time: '04:00 PM' }
  ],
  Saturday: [
    { sl: '01', session: 'Light Morning Jog & Yoga Stretch', instructor: 'Suman Pun Magar', venue: 'Main Training Ground', time: '06:00 AM' },
    { sl: '02', session: 'Breakfast & Exam Preparation', instructor: 'Hostel Warden', venue: 'Dining Hall', time: '08:00 AM' },
    { sl: '03', session: 'Weekly Full-Length Written Mock Test', instructor: 'Dipendra Thapa Magar', venue: 'Exam Hall', time: '09:30 AM' },
    { sl: '04', session: 'Answer Review & Mistake Analysis', instructor: 'Dipendra Thapa Magar', venue: 'Exam Hall', time: '11:30 AM' },
    { sl: '05', session: 'Lunch Break & Personal Rest', instructor: 'N/A', venue: 'Dining Hall', time: '01:00 PM' },
    { sl: '06', session: 'Weekly Progress Report & Mentoring', instructor: 'Sub. Maj. (Retd.) Krishna Ale', venue: 'Seminar Room', time: '03:00 PM' },
    { sl: '07', session: 'Kit Maintenance & Next-Week Prep', instructor: 'Hostel Warden', venue: 'Dormitory', time: '05:00 PM' }
  ]
};

export const DailyRoutineSection: React.FC = () => {
  const [activeDay, setActiveDay] = useState<DayKey>('Sunday');
  const rows = WEEKLY_ROUTINE[activeDay];

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24 border-b border-slate-200/70">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div data-reveal="fade-up" className="text-center max-w-2xl mx-auto mb-10">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson">
            DAILY ROUTINE
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink mt-2">
            Weekly Training Schedule
          </h2>
          <p className="text-sm sm:text-base text-muted mt-3">
            A disciplined daily timetable followed across all seven days at the GurkhaYouth training center.
          </p>
        </div>

        {/* Day Selector Tabs for All 7 Days */}
        <div data-reveal="fade-up" className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {DAYS.map((day) => {
            const isActive = day === activeDay;
            return (
              <button
                key={day}
                type="button"
                onClick={() => setActiveDay(day)}
                className={`px-4 py-2.5 rounded-sm text-xs sm:text-sm font-bold uppercase tracking-wider transition border ${
                  isActive
                    ? 'bg-brand-crimson text-white border-brand-crimson shadow-sm'
                    : 'bg-white text-ink border-slate-200 hover:border-brand-crimson hover:text-brand-crimson'
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>

        {/* Clean Centered Routine Table */}
        <div data-reveal="fade-up" className="overflow-x-auto border border-slate-200/80 shadow-sm">
          <table className="w-full min-w-[680px] text-center border-collapse bg-white">
            <thead>
              <tr className="bg-[#EAECEF] text-ink text-xs sm:text-sm font-extrabold uppercase tracking-wider">
                <th className="py-4 px-4 border-b border-r border-slate-200/80 w-16">SL</th>
                <th className="py-4 px-5 border-b border-r border-slate-200/80">SESSION</th>
                <th className="py-4 px-5 border-b border-r border-slate-200/80">INSTRUCTOR</th>
                <th className="py-4 px-5 border-b border-r border-slate-200/80">VENUE</th>
                <th className="py-4 px-5 border-b border-slate-200/80 w-32">TIME</th>
              </tr>
            </thead>
            <tbody className="text-sm text-slate-600">
              {rows.map((row) => (
                <tr key={row.sl} className="hover:bg-slate-50/90 transition-colors">
                  <td className="py-4 px-4 border-b border-r border-slate-200/80 font-semibold text-slate-500">
                    {row.sl}
                  </td>
                  <td className="py-4 px-5 border-b border-r border-slate-200/80 font-medium text-ink">
                    {row.session}
                  </td>
                  <td className="py-4 px-5 border-b border-r border-slate-200/80">
                    {row.instructor}
                  </td>
                  <td className="py-4 px-5 border-b border-r border-slate-200/80">
                    {row.venue}
                  </td>
                  <td className="py-4 px-5 border-b border-slate-200/80 font-semibold text-brand-crimson whitespace-nowrap">
                    {row.time}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
