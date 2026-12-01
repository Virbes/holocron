// @ts-nocheck
import { SliderLogin } from './SliderLogin';


interface Props {
    children: React.ReactNode;
}

export default function AuthWrapper({ children }: Props) {
    return (
        <div className="h-screen md:flex bg-gray-50">

            <div className="flex flex-col items-center justify-center px-6 py-8 md:px-8 lg:px-12 md:w-5/12">
                {children}
            </div>

            {/* Slider Section */}
            <div className="hidden md:block md:w-7/12">
                <SliderLogin />
            </div>
        </div>
    )
}