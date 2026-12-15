import { Building2 } from "lucide-react";
import GridShape from "../../components/common/GridShape";

export default function AuthLayout({ children }) {
    return (
        <div className="relative z-[1] bg-white p-6 sm:p-0 dark:bg-gray-900">
            <div className="relative flex  w-full flex-col justify-center sm:p-0 lg:flex-row dark:bg-gray-900">
                {children}
                <div className="hidden h-gull w-full items-center  lg:grid lg:w-1/2 dark:bg-white/5">
                    <div className="relative z-[1] flex items-center justify-center">
                        <GridShape />
                        <div className="flex max-w-xs flex-col items-center">
                            <div className="w-20 h-20 rounded-xl bg-teal-600 flex items-center justify-center shadow-md shadow-teal-200 group-hover:scale-105 transition-transform">
                                <Building2 className="w-10 h-10 text-white" />
                            </div>
                            <span className="font-extrabold text-4xl tracking-tight text-slate-900">
                                Multi<span className="text-teal-600">Tenant</span>
                            </span>
                        </div>
                    </div>


                </div>


            </div>
        </div>
    );
}