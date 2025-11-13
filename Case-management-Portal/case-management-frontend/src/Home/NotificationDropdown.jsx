import { Bell, Check, Clock, AlertCircle, FileText } from 'lucide-react';
import { useState } from 'react';

export const NotificationDropdown = ({ notifications }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(notifications);

  const markAsRead = () => {
    setUnreadNotifications([]);
    setIsOpen(false);
  };

  const getNotificationIcon = (notification) => {
    if (notification.includes('reminder')) {
      return <Clock className="w-4 h-4" />;
    }
    if (notification.includes('uploaded')) {
      return <FileText className="w-4 h-4" />;
    }
    return <AlertCircle className="w-4 h-4" />;
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-full hover:bg-gray-200"
      >
        <Bell className="w-5 h-5" />
        {unreadNotifications.length > 0 && (
          <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {unreadNotifications.length}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 bg-white rounded-md shadow-lg z-50 border border-gray-200">
          <div className="p-3 border-b flex justify-between items-center">
            <h3 className="font-medium">Notifications</h3>
            {unreadNotifications.length > 0 && (
              <button 
                onClick={markAsRead}
                className="text-xs text-blue-600 flex items-center"
              >
                <Check className="w-3 h-3 mr-1" /> Mark all read
              </button>
            )}
          </div>
          <div className="max-h-80 overflow-y-auto">
            {unreadNotifications.length === 0 ? (
              <div className="p-4 text-center text-gray-500">No new notifications</div>
            ) : (
              unreadNotifications.map((notification, index) => (
                <div
                  key={index}
                  className="p-3 border-b hover:bg-gray-50 cursor-pointer"
                >
                  <div className="flex items-start">
                    <div className="p-1 rounded-full mr-3 text-blue-500">
                      {getNotificationIcon(notification)}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{notification}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="p-2 border-t text-center">
            <button 
              className="text-xs text-blue-600 hover:text-blue-800"
              onClick={() => setIsOpen(false)}
            >
              View all notifications
            </button>
          </div>
        </div>
      )}
    </div>
  );
};