'use client';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

const stepsData = [
  { id: 1, name: 'Choose Plan', href: '/subscribe' },
  { id: 2, name: 'Land Details', href: '/subscribe/land-details' },
  { id: 3, name: 'Soil Test', href: '/subscribe/soil-test' },
  { id: 4, name: 'Crop Choice', href: '/subscribe/recommendations' },
  { id: 5, name: 'Summary', href: '/subscribe/summary' },
  { id: 6, name: 'Materials', href: '/subscribe/materials' },
  { id: 7, name: 'Payment', href: '/subscribe/payment' },
  { id: 8, name: 'Success', href: '/subscribe/success' },
];

export function Stepper() {
  const pathname = usePathname();
  
  let currentStepIndex = stepsData.findIndex(step => step.href === pathname);

  return (
    <div className="w-full">
        <ol className="flex items-center w-full">
            {stepsData.map((step, index) => {
                const isCompleted = index < currentStepIndex;
                const isCurrent = index === currentStepIndex;

                return (
                    <li
                        key={step.id}
                        className={cn(
                            "flex w-full items-center",
                            index !== stepsData.length - 1 && "after:content-[''] after:w-full after:h-1 after:border-b after:border-border after:border-4 after:inline-block",
                            isCompleted && "after:border-primary"
                        )}
                    >
                        <div className="flex flex-col items-center">
                            <div
                                className={cn(
                                    "flex items-center justify-center w-10 h-10 bg-background border-2 rounded-full shrink-0",
                                    isCompleted && "bg-primary border-primary text-primary-foreground",
                                    isCurrent && "border-primary",
                                )}
                            >
                                {isCompleted ? <Check className="w-5 h-5" /> : <span className={cn(isCurrent && "text-primary font-bold")}>{step.id}</span>}
                            </div>
                             <p className={cn("text-xs text-center mt-2 w-20", isCurrent ? "text-primary font-semibold" : "text-muted-foreground")}>{step.name}</p>
                        </div>
                    </li>
                );
            })}
        </ol>
    </div>
  );
}
