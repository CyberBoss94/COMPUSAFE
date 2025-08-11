import { useQuery } from "@tanstack/react-query";
import { TrendingUp } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface ProgressData {
  labType: string;
  completionPercentage: number;
  completedSteps: string[];
}

export default function ProgressTracker() {
  const { data: progressData, isLoading } = useQuery<ProgressData[]>({
    queryKey: ["/api/progress"],
  });

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            <div className="h-3 bg-gray-200 rounded"></div>
            <div className="h-2 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  const symmetricProgress = progressData?.find(p => p.labType === "symmetric") || {
    labType: "symmetric",
    completionPercentage: 0,
    completedSteps: []
  };

  const asymmetricProgress = progressData?.find(p => p.labType === "asymmetric") || {
    labType: "asymmetric", 
    completionPercentage: 0,
    completedSteps: []
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
      <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <TrendingUp className="text-edu-blue mr-3" size={20} />
        Your Learning Progress
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span>Symmetric Encryption</span>
            <span className="text-edu-blue font-medium" data-testid="progress-symmetric">
              {symmetricProgress.completionPercentage}%
            </span>
          </div>
          <Progress 
            value={symmetricProgress.completionPercentage} 
            className="w-full"
            data-testid="progress-bar-symmetric"
          />
        </div>
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span>Asymmetric Encryption</span>
            <span className="text-gray-500 font-medium" data-testid="progress-asymmetric">
              {asymmetricProgress.completionPercentage}%
            </span>
          </div>
          <Progress 
            value={asymmetricProgress.completionPercentage}
            className="w-full"
            data-testid="progress-bar-asymmetric"
          />
        </div>
      </div>
    </div>
  );
}
