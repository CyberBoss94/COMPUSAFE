import { Button } from "@/components/ui/button";

interface AlgorithmSelectorProps {
  algorithms: Array<{ id: string; name: string }>;
  selectedAlgorithm: string;
  onSelect: (algorithm: string) => void;
  className?: string;
}

export default function AlgorithmSelector({
  algorithms,
  selectedAlgorithm,
  onSelect,
  className = "",
}: AlgorithmSelectorProps) {
  return (
    <div className={className}>
      <label className="block text-compact font-medium text-gray-700 dark:text-gray-300 mb-3">Choose Algorithm</label>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {algorithms.map((algorithm) => (
          <Button
            key={algorithm.id}
            size="sm"
            variant={selectedAlgorithm === algorithm.id ? "default" : "outline"}
            onClick={() => onSelect(algorithm.id)}
            className={`transition-colors text-compact font-medium ${
              selectedAlgorithm === algorithm.id
                ? "bg-edu-blue hover:bg-blue-600 text-white border-edu-blue"
                : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 border-gray-300 dark:border-gray-600"
            }`}
            data-testid={`button-algorithm-${algorithm.id.toLowerCase()}`}
          >
            {algorithm.id}
          </Button>
        ))}
      </div>
    </div>
  );
}
