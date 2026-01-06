import Notification from '../components/Notification/Notification';
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useState,
} from 'react';
import { Howl } from "howler";
import type { NotificationType } from '../types';

type NotificationData = {
  message: string;
  type: NotificationType;
  isError?: boolean;
};

const sounds: Record<NotificationType, Howl> = {
  process: new Howl({ src: ["/sounds/00b12a49d2828b8.mp3"] }),
  success: new Howl({ src: ["/sounds/bb770c520f7e284.mp3"] }),
  error: new Howl({ src: ["/sounds/0a488e72a56b1a8.mp3"] }),
  duplicate: new Howl({ src: ["/sounds/0a488e72a56b1a8.mp3"] }),
};

type NotifyFn = (type: NotificationType, message: string, isError?: boolean) => void;

const NotificationContext = createContext<NotifyFn>(() => { });

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const [notif, setNotif] = useState<NotificationData | null>(null);

  const notify: NotifyFn = useCallback((type, message, isError = false) => {
    const sound = sounds[type];
    if (sound) {
      sound.stop();
      sound.play();
    }

    setNotif({ message, isError, type });

    setTimeout(() => setNotif(null), 2000);
  }, []);

  return (
    <NotificationContext.Provider value={notify}>
      {children}
      {notif && <Notification not={notif.message} isError={notif.isError} />}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => useContext(NotificationContext);
