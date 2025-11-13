import React, { useState, useEffect } from "react";
import axios from "axios";
import { format, isSameDay } from "date-fns";
import {
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  XMarkIcon
} from "@heroicons/react/24/solid";

const DocumentViewerWithCalendar = () => {
  const [events, setEvents] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showEventForm, setShowEventForm] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: "",
    date: format(new Date(), "yyyy-MM-dd"),
    type: "meeting"
  });

  // Fetch events from backend
  useEffect(() => {
    axios.get("/api/events")
      .then(res => setEvents(res.data))
      .catch(err => console.error("Error fetching events", err));
  }, []);

  const filteredEvents = events.filter(event =>
    isSameDay(new Date(event.date), selectedDate)
  );

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const renderCalendarDays = () => {
    const days = [];
    const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const lastDay = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);

    for (let i = 0; i < firstDay.getDay(); i++) {
      days.push(<div key={`empty-${i}`} className="h-10" />);
    }

    for (let d = 1; d <= lastDay.getDate(); d++) {
      const dayDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), d);
      const hasEvent = events.some(event => isSameDay(new Date(event.date), dayDate));

      days.push(
        <button
          key={d}
          onClick={() => setSelectedDate(dayDate)}
          className={`h-10 w-10 rounded-full flex items-center justify-center
            ${isSameDay(dayDate, new Date()) ? "bg-blue-100" : ""}
            ${isSameDay(dayDate, selectedDate) ? "bg-blue-600 text-white" : ""}
            ${hasEvent ? "border-2 border-blue-500" : ""}
            hover:bg-blue-100 transition`}
        >
          {d}
        </button>
      );
    }

    return days;
  };

  const handleEventSubmit = async () => {
    try {
      const response = await axios.post("/api/events", {
        title: newEvent.title,
        date: newEvent.date,
        type: newEvent.type
      });
      alert("Event scheduled successfully!");
      setEvents([...events, response.data]);
      setShowEventForm(false);
    } catch (error) {
      alert("Failed to schedule event.");
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-3">
        {/* Calendar */}
        <div className="border-r p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium flex items-center">
              <CalendarIcon className="h-5 w-5 mr-2 text-blue-600" />
              Calendar
            </h3>
            <div className="flex space-x-2">
              <button onClick={prevMonth} className="p-1 hover:bg-gray-100 rounded">
                <ChevronLeftIcon className="h-5 w-5" />
              </button>
              <button onClick={nextMonth} className="p-1 hover:bg-gray-100 rounded">
                <ChevronRightIcon className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="text-center font-medium mb-2">
            {format(currentDate, "MMMM yyyy")}
          </div>

          <div className="grid grid-cols-7 gap-1 mb-2">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(day => (
              <div key={day} className="text-xs text-center text-gray-500">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {renderCalendarDays()}
          </div>

          <button
            onClick={() => setShowEventForm(true)}
            className="mt-4 w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            Schedule Event
          </button>
        </div>

        {/* Event List */}
        <div className="md:col-span-2 p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium">
              Events for {format(selectedDate, "MMMM d, yyyy")}
            </h3>
            <span className="text-sm text-gray-500">
              {filteredEvents.length} events
            </span>
          </div>

          {filteredEvents.length === 0 ? (
            <div className="text-center py-8 text-gray-500">No events on this day.</div>
          ) : (
            <div className="space-y-3">
              {filteredEvents.map(event => (
                <div key={event.id} className="border rounded-lg p-3 hover:shadow-md transition">
                  <h4 className="font-medium">{event.title}</h4>
                  <p className="text-sm text-gray-600">{event.type}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Event Modal */}
      {showEventForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
            <div className="flex justify-between items-center border-b p-4">
              <h3 className="font-medium">Schedule New Event</h3>
              <button onClick={() => setShowEventForm(false)}>
                <XMarkIcon className="h-5 w-5 text-gray-500" />
              </button>
            </div>

            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <input
                  type="text"
                  className="w-full border rounded-md p-2"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Date</label>
                <input
                  type="date"
                  className="w-full border rounded-md p-2"
                  value={newEvent.date}
                  onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Type</label>
                <select
                  className="w-full border rounded-md p-2"
                  value={newEvent.type}
                  onChange={(e) => setNewEvent({ ...newEvent, type: e.target.value })}
                >
                  <option value="meeting">Meeting</option>
                  <option value="hearing">Hearing</option>
                  <option value="deadline">Deadline</option>
                </select>
              </div>
            </div>

            <div className="border-t p-4 flex justify-end space-x-2">
              <button
                onClick={() => setShowEventForm(false)}
                className="px-4 py-2 border rounded-md"
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                onClick={handleEventSubmit}
              >
                Schedule
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentViewerWithCalendar;
