import React from 'react';
interface DashboardCardProps {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  footerText?: string;
  footerIcon?: ReactNode;
  className?: string;
}
const DashboardCard: React.FC<DashboardCardProps> = ({
  title,
  icon,
  children,
  footerText,
  footerIcon,
  className = ''
}) => {
  return <div className={`bg-white rounded-xl shadow-sm p-4 border border-gray-100 ${className}`}>
      <div className="flex items-center mb-4">
        {icon && <div className="mr-2">{icon}</div>}
        <h3 className="font-semibold text-gray-800">{title}</h3>
      </div>
      <div className="mb-3">{children}</div>
      {footerText && <div className="mt-3 pt-3 border-t border-gray-100">
          <button className="flex items-center text-sm text-blue-600 hover:text-blue-800">
            <span>{footerText}</span>
            {footerIcon && <div className="ml-1">{footerIcon}</div>}
          </button>
        </div>}
    </div>;
};
export default DashboardCard;