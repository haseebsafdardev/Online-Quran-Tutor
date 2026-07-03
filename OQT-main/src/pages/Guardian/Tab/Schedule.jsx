/* eslint-disable no-unused-vars */
import React, { useCallback, useEffect, useState } from "react";
import "../../../style/Guardian/Tab/Schedule.css";

import ChildrenHeader from "../../../components/ChildrenHeader";
import { Base_URL } from "../../../config";
import { useChildrens } from "../../../context/Childrens";

const TIME_COLUMN_WIDTH = 90;

export default function Schedule() {
  const [loading, setLoading] = useState(false);
  const [scheduleList, setScheduleList] = useState([]);
  const [timeList, setTimeList] = useState([]);

  const { selectedChildID,child } = useChildrens();

  const fetchSchedule = useCallback(async () => {
    try {
      setLoading(true);
      console.log(selectedChildID);
      console.log(child);
      const response = await fetch(
        `${Base_URL}Slots/GetSlotsWithDay?userid=${selectedChildID}`,
      );

      if (response.ok) {
        const data = await response.json();

        if (data.length > 0) {
          setTimeList(data[0].Slots);
          setScheduleList(data);
        }
      }
    } catch (error) {
      console.log("Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  }, [selectedChildID]);

  useEffect(() => {
    if (selectedChildID) {
      fetchSchedule();
    }
  }, [selectedChildID, fetchSchedule]);

  const getDayLabel = (day) => {
    const days = {
      Monday: "Mon",
      Tuesday: "Tue",
      Wednesday: "Wed",
      Thursday: "Thu",
      Friday: "Fri",
      Saturday: "Sat",
      Sunday: "Sun",
    };

    return days[day] || day;
  };

  const onClickSlot = async (item) => {
    let url = "";

    if (item?.Status === "available") {
      url = "slots/bookedstudentslot";
    } else {
      url = "slots/availablestudentslot";
    }

    const data = {
      UserId: selectedChildID,
      DayId: item.DayID,
      SlotId: item?.SlotID,
    };

    try {
      setLoading(true);

      const response = await fetch(`${Base_URL}${url}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        await fetchSchedule();
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="schedule-page">
      {/* <ChildrenHeader /> */}

      {/* Islamic Background Glow */}
      <div className="schedule-overlay"></div>

      <div className="schedule-container">
        {/* Top Section */}
        <div className="schedule-header">
          <div>
            <h1>Weekly Schedule</h1>
            <p>Manage your Quran class availability and booking schedule</p>
          </div>

          <button className="refresh-btn" onClick={fetchSchedule}>
            Refresh
          </button>
        </div>

        {/* Schedule Table */}
        <div className="schedule-table-wrapper">
          {/* Time Column */}
          <div className="time-column" style={{ width: TIME_COLUMN_WIDTH }}>
            <div className="column-header">
              <span>Time</span>
            </div>

            {timeList.map((item) => {
              const startHour = item?.StartTime?.split(":")[0];

              const endHour = item?.EndTime?.split(":")[0];

              return (
                <div key={item?.SlotID} className="time-cell">
                  {startHour} - {endHour}
                </div>
              );
            })}
          </div>

          {/* Days */}
          <div className="days-wrapper">
            {scheduleList.map((day) => (
              <div key={day?.DayID} className="day-column">
                <div className="column-header">
                  <span>{getDayLabel(day?.DayName)}</span>
                </div>

                {day?.Slots?.map((slot) => (
                  <div
                    key={slot?.SlotID}
                    className={`slot-cell ${
                      slot?.Status === "booked"
                        ? "booked-slot"
                        : "available-slot"
                    }`}
                  >
                    <label className="checkbox-container">
                      <input
                        type="checkbox"
                        checked={slot?.Status?.toString() === "booked"}
                        onChange={() => onClickSlot(slot)}
                      />

                      <span className="custom-checkmark"></span>
                    </label>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Loader */}
      {loading && (
        <div className="loader-overlay">
          <div className="loader-box">
            <div className="spinner"></div>
            <p>Updating Schedule...</p>
          </div>
        </div>
      )}
    </div>
  );
}
