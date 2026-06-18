"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { createTraining } from "@/actions/trainings";
import toast from "react-hot-toast";
import { TRAININGS } from "@/lib/constants";

type Phase = {
  name: string;
  start_date: Date | undefined;
  end_date: Date | undefined;
};

export function CreateTraining() {
  const router = useRouter();
  const [trainingType, setTrainingType] = useState<string>("");
  const [phases, setPhases] = useState<Phase[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registrationStartDate, setRegistrationStartDate] = useState<
    Date | undefined
  >(undefined);
  const [registrationEndDate, setRegistrationEndDate] = useState<
    Date | undefined
  >(undefined);

  useEffect(() => {
    if (trainingType === TRAININGS[0]) {
      setPhases([
        {
          name: "تدريب تكويني مشترك",
          start_date: undefined,
          end_date: undefined,
        },
        { name: "تكوين تطبيقي", start_date: undefined, end_date: undefined },
        { name: "تربص", start_date: undefined, end_date: undefined },
        { name: "امتحان نهائي", start_date: undefined, end_date: undefined },
      ]);
    } else if (trainingType) {
      setPhases([
        { name: "default", start_date: undefined, end_date: undefined },
      ]);
      setRegistrationStartDate(undefined);
      setRegistrationEndDate(undefined);
    } else {
      setPhases([]);
      setRegistrationStartDate(undefined);
      setRegistrationEndDate(undefined);
    }
  }, [trainingType]);

  const updatePhaseDate = (
    index: number,
    field: "start_date" | "end_date",
    date: Date | undefined
  ) => {
    const newPhases = [...phases];
    newPhases[index][field] = date;
    setPhases(newPhases);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsSubmitting(true);

    try {
      // Create a FormData object
      const formData = new FormData();
      formData.append("type", trainingType);
      formData.append("start_date", phases[0]?.start_date?.toISOString() || "");
      formData.append(
        "end_date",
        phases[phases.length - 1]?.end_date?.toISOString() || ""
      );
      formData.append("phases", JSON.stringify(phases));

      // Add registration dates if they exist
      if (registrationStartDate) {
        formData.append(
          "registration_start_date",
          registrationStartDate.toISOString()
        );
      }
      if (registrationEndDate) {
        formData.append(
          "registration_end_date",
          registrationEndDate.toISOString()
        );
      }

      // Call the server action
      const result = await createTraining(formData);

      if (result?.error) {
        toast.error(result.error);
      }

      if (result?.success) {
        toast.success("تم انشاء الدورة التدريبية بنجاح");
        router.push("/trainings/" + result.data);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("حدث خطأ أثناء إنشاء الدورة التدريبية");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = () => {
    if (!trainingType) return false;

    const phasesValid = phases.every(
      (phase) => phase.start_date && phase.end_date
    );

    // For "دورة أولية", also check registration dates
    if (trainingType === TRAININGS[0]) {
      return phasesValid && registrationStartDate && registrationEndDate;
    }

    return phasesValid;
  };

  return (
    <Card className="w-full mx-auto">
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="bootcamp-type">نوع الدورة</Label>
            <Select value={trainingType} onValueChange={setTrainingType}>
              <SelectTrigger id="bootcamp-type">
                <SelectValue placeholder="اختر نوع الدورة" />
              </SelectTrigger>
              <SelectContent>
                {Object.values(TRAININGS).map((training) => (
                  <SelectItem value={training}>{training}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {trainingType === TRAININGS[0] && (
            <div className="space-y-4 p-4 border rounded-md">
              <h2 className="text-xl font-semibold">فترة التسجيل</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="registration-start-date">
                    تاريخ بداية التسجيل
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-right font-normal",
                          !registrationStartDate && "text-muted-foreground"
                        )}
                        id="registration-start-date"
                      >
                        <CalendarIcon className="ml-2 h-4 w-4" />
                        {registrationStartDate ? (
                          format(registrationStartDate, "PPP", { locale: ar })
                        ) : (
                          <span>اختر تاريخ</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={registrationStartDate}
                        onSelect={setRegistrationStartDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="registration-end-date">
                    تاريخ نهاية التسجيل
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-right font-normal",
                          !registrationEndDate && "text-muted-foreground"
                        )}
                        id="registration-end-date"
                      >
                        <CalendarIcon className="ml-2 h-4 w-4" />
                        {registrationEndDate ? (
                          format(registrationEndDate, "PPP", { locale: ar })
                        ) : (
                          <span>اختر تاريخ</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={registrationEndDate}
                        onSelect={setRegistrationEndDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </div>
          )}

          {phases.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">المراحل</h2>

              {phases.map((phase, index) => (
                <div key={index} className="space-y-4 p-4 border rounded-md">
                  <div className="font-medium">
                    {phase.name === "default" ? "المدة" : phase.name}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor={`start-date-${index}`}>
                        تاريخ البداية
                      </Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-right font-normal",
                              !phase.start_date && "text-muted-foreground"
                            )}
                            id={`start-date-${index}`}
                          >
                            <CalendarIcon className="ml-2 h-4 w-4" />
                            {phase.start_date ? (
                              format(phase.start_date, "PPP", { locale: ar })
                            ) : (
                              <span>اختر تاريخ</span>
                            )}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={phase.start_date}
                            onSelect={(date) =>
                              updatePhaseDate(index, "start_date", date)
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`end-date-${index}`}>تاريخ النهاية</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-right font-normal",
                              !phase.end_date && "text-muted-foreground"
                            )}
                            id={`end-date-${index}`}
                          >
                            <CalendarIcon className="ml-2 h-4 w-4" />
                            {phase.end_date ? (
                              format(phase.end_date, "PPP", { locale: ar })
                            ) : (
                              <span>اختر تاريخ</span>
                            )}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={phase.end_date}
                            onSelect={(date) =>
                              updatePhaseDate(index, "end_date", date)
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-end">
            <Button type="submit" disabled={!isFormValid() || isSubmitting}>
              {isSubmitting ? "جاري الإنشاء..." : "إنشاء الدورة"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
