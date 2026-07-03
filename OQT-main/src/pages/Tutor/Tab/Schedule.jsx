import React, { useCallback, useEffect, useState } from "react";
import "../../../style/Tutor/Tab/Schedule.css";
import { ipconfig } from "../../../config";
import { useAuth } from "../../../context/Auth";

export default function Schedule() {
  const { user } = useAuth();

  const [scheduleList, setScheduleList] = useState([]);
  const [timeList, setTimeList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const fetchSchedule = useCallback(async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `${ipconfig}Slots/GetSlotsWithDay?userid=${user?.userID}`
      );

      if (response.ok) {
        const data = await response.json();

        if (data?.length > 0) {
          setTimeList(data[0].Slots || []);
          setScheduleList(data || []);
        }
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [user?.userID]);

  useEffect(() => {
    if (user?.userID) fetchSchedule();
  }, [fetchSchedule, user?.userID]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchSchedule();
  };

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
    try {
      setLoading(true);

      const response = await fetch(
        `${ipconfig}slots/UpdateStatusTutorBooked`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            UserId: user?.userID,
            DayId: item?.DayID,
            SlotId: item?.SlotID,
          }),
        }
      );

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

      <div className="pageTitle">
  <div>
    <h1>Set Your Timetable</h1>
    <span>Manage your weekly availability easily</span>
  </div>

  <div className="badge">Tutor Panel</div>
</div>
      {/* HEADER */}
      

      {/* LOADING */}
      {loading && <div className="loader">Loading...</div>}

      {/* GRID */}
      <div className="gridContainer">

        {/* TIME COLUMN */}
        <div className="timeColumn">
          <div className="columnHeader">Time</div>

          {timeList.map((item) => (
            <div key={item.SlotID} className="timeCell">
              {item?.StartTime?.split(":")[0]} -{" "}
              {item?.EndTime?.split(":")[0]}
            </div>
          ))}
        </div>

        {/* DAYS GRID */}
        <div className="daysGrid">

          {scheduleList.map((day) => (
            <div key={day.DayID} className="dayColumn">

              <div className="columnHeader">
                {getDayLabel(day?.DayName)}
              </div>

              {day?.Slots?.map((slot) => (
                <div key={slot.SlotID} className="checkboxCell">

                  <input
                    type="checkbox"
                    checked={slot.Status === "booked"}
                    onChange={() => onClickSlot(slot)}
                  />

                </div>
              ))}

            </div>
          ))}

        </div>
      </div>
    </div>
  );
}