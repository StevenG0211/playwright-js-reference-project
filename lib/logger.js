import path from 'path';
import { createLogger, format, transports } from 'winston';

const { combine, timestamp, label, printf } = format;

const getLabel = function (moduleName) {
  const parts = moduleName.filename.split(path.sep);
  return path.join(parts[parts.length - 2], parts.pop() || '');
};

const myFormat = printf(({ level, message, label, timestamp }) => {
  return `${timestamp} [${level}] [${label}]: ${message}`;
});

export default function (moduleName) {
  return createLogger({
    format: combine(
      label({ label: getLabel(moduleName) }),
      timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
      myFormat
    ),
    transports: [new transports.Console()]
  });
}
