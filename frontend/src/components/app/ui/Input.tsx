// @ts-nocheck
import { cn } from '@/lib/utils';
import { Eye, EyeOff } from 'lucide-react';
import { Input as InputShad } from '@/components/ui/input';
import { useState, type InputHTMLAttributes } from 'react';
import { formatPhoneNumber, onlyNumbers } from '@/utils/stringUtils';


export const InputAuth = ({ type, placeholder, name, value, onChange, className, error, ...props }: InputHTMLAttributes<HTMLInputElement> & { error?: string }) => {

    const [showPassword, setShowPassword] = useState(false);

    if (type === 'password') {
        return (
            <div className="relative">
                <InputShad
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder={placeholder}
                    name={name}
                    value={value}
                    onChange={onChange}
                    className={cn(className, error && 'border-destructive')}
                    {...props}
                />
                <button
                    type="button"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500 hover:text-slate-700 cursor-pointer"
                    onClick={() => setShowPassword(!showPassword)}
                >
                    {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                </button>
            </div>
        )
    }


    return (
        <InputShad
            type={type}
            placeholder={placeholder}
            name={name}
            value={value}
            onChange={onChange}
            className={cn(className, error && 'border-destructive')}
            {...props}
        />
    )
}

export const InvalidFeedback = ({ error, customMessage }: { error?: string, customMessage?: string }) => {

    if (!error) return null;

    return (
        <p className="mt-2 text-pink-600 text-sm">{customMessage || error}</p>
    )
}


export const InputPhoneNumber =({ placeholder, name, value, onChange, className, error, ...props }: InputHTMLAttributes<HTMLInputElement> & { error?: string, onChange?: (value: string) => void }) => {
    const [displayPhoneNumber, setDisplayPhoneNumber] = useState(formatPhoneNumber(value as string, '(###) ###-####') || '');

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = event.target;

        const numbers = onlyNumbers(value);
        const formattedNumber = formatPhoneNumber(numbers, '(###) ###-####');

        setDisplayPhoneNumber(formattedNumber);
        onChange?.(numbers);
    }

    return (
        <div className="relative">
            <InputShad
                type="text"
                placeholder={placeholder}
                name={name}
                value={displayPhoneNumber}
                onChange={handleChange}
                className={cn(className, error && 'border-destructive')}
                {...props}
            />
        </div>
    )
}