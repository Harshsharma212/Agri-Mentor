'use client';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Check, FlaskConical, Pencil, FileText } from 'lucide-react';

const stepsData = [
  { id: 1, name: 'Booking', href: '/soil-testing/book', icon: Pencil, paths: ['/soil-testing', '/soil-testing/book', '/soil-testing/select-plan', '/soil-testing/summary', '/soil-testing/payment'] },
  { id: 2, name: 'Testing', href: '/soil-testing/track', icon: FlaskConical, paths: ['/soil-testing/track', '/soil-testing/success'] },
  { id: 3, name: 'Report', href: '/soil-testing/report', icon: FileText, paths: ['/soil-testing/report'] },
];

export function SoilTestStepper() {
  const pathname = usePathname();
  
  let currentStepIndex = stepsData.findIndex(step => step.paths.includes(pathname));
  if (pathname === '/soil-testing') currentStepIndex = 0;

  return (
    <div className="w-full">
        <ol className="flex items-center w-full max-w-xl mx-auto">
            {stepsData.map((step, index) => {
                const isCompleted = index < currentStepIndex;
                const isCurrent = index === currentStepIndex;
                const Icon = step.icon;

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
                                    "flex items-center justify-center w-12 h-12 bg-card border-2 rounded-full shrink-0",
                                    isCompleted && "bg-primary border-primary text-primary-foreground",
                                    isCurrent && "border-primary",
                                )}
                            >
                                {isCompleted ? <Check className="w-6 h-6" /> : <Icon className={cn("w-6 h-6", isCurrent && "text-primary")} />}
                            </div>
                             <p className={cn("text-sm text-center mt-2 w-20", isCurrent ? "text-primary font-semibold" : "text-muted-foreground")}>{step.name}</p>
                        </div>
                    </li>
                );
            })}
        </ol>
    </div>
  );
}
