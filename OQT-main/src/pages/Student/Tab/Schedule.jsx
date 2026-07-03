/* eslint-disable react-hooks/exhaustive-deps */
import React, { useCallback, useEffect, useState } from "react";
import "../../../style/Student/Tab/Schedule.css";

import { Base_URL } from "../../../config";
import { useAuth } from "../../../context/Auth";

const TIME_COLUMN_WIDTH = 80;

export default function Schedule() {
  const { user } = useAuth();

  const [loading, setLoading] = useState(false);
  const [scheduleList, setScheduleList] = useState([]);
  const [timeList, setTimeList] = useState([]);

  // ================= FETCH SCHEDULE =================
  const fetchSchedule = useCallback(async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `${Base_URL}Slots/GetSlotsWithDay?userid=${user?.userID}`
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
  }, [user?.userID]);

  useEffect(() => {
    if (user?.userID) {
      fetchSchedule();
    }
  }, [fetchSchedule]);

  // ================= DAY LABEL =================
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

  // ================= SLOT CLICK =================
  const onClickSlot = async (item) => {
    let url = "";

    if (item?.Status === "available") {
      url = "slots/bookedstudentslot";
    } else {
      url = "slots/availablestudentslot";
    }

    const data = {
      UserId: user?.userID,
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
    <div className="schedulePage">
      {/* HEADER */}
      <div className="scheduleHeader">
        <div>
          <h1>Weekly Schedule</h1>
          <p>Manage your available class timings</p>
        </div>

        <button className="refreshBtn" onClick={fetchSchedule}>
          Refresh
        </button>
      </div>

      {/* GRID */}
      <div className="scheduleWrapper">
        {/* TIME COLUMN */}
        <div
          className="timeColumn"
          style={{ width: TIME_COLUMN_WIDTH }}
        >
          <div className="columnHeader">
            <span>Time</span>
          </div>

          {timeList.map((item) => {
            const startHour = item?.StartTime?.split(":")[0];
            const endHour = item?.EndTime?.split(":")[0];

            return (
              <div
                key={item?.SlotID}
                className="timeCell"
              >
                {startHour} - {endHour}
              </div>
            );
          })}
        </div>

        {/* DAYS */}
        <div className="daysContainer">
          {scheduleList.map((day) => (
            <div key={day?.DayID} className="dayColumn">
              {/* HEADER */}
              <div className="columnHeader">
                <span>{getDayLabel(day?.DayName)}</span>
              </div>

              {/* SLOTS */}
              {day?.Slots?.map((slot) => (
                <div
                  key={slot?.SlotID}
                  className="checkboxCell"
                >
                  <input
                    type="checkbox"
                    checked={slot?.Status === "booked"}
                    onChange={() => onClickSlot(slot)}
                    className="scheduleCheckbox"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* LOADING */}
      {loading && (
        <div className="loadingOverlay">
          <div className="loaderBox">
            Loading Schedule...
          </div>
        </div>
      )}
    </div>
  );
}