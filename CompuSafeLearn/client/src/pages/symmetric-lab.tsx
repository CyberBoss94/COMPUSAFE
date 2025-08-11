import { useState, useEffect } from "react";
import { Lock, FileText, Shield, Unlock, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AlgorithmSelector from "@/components/labs/algorithm-selector";
import EncryptionDemo from "@/components/labs/encryption-demo";
import DecryptionDemo from "@/components/labs/decryption-demo";
import KnowledgeCheck from "@/components/labs/knowledge-check";
import { SYMMETRIC_ALGORITHMS, ALGORITHM_INFO } from "@/lib/crypto-utils";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

const KNOWLEDGE_QUESTIONS = [
  {
    id: "symmetric-challenge",
    question: "What is the main challenge with symmetric encryption?",
    options: [
      { value: "speed", label: "It's too slow for large files" },
      { value: "complexity", label: "It's too complex to implement" },
      { value: "key-sharing", label: "Safely sharing the key between parties" },
    ],
    correctAnswer: "key-sharing",
    explanation: "The main challenge with symmetric encryption is safely sharing the secret key between parties without it being intercepted. This is known as the key distribution problem.",
  },
  {
    id: "symmetric-advantage",
    question: "What is the main advantage of symmetric encryption?",
    options: [
      { value: "security", label: "It's more secure than asymmetric encryption" },
      { value: "speed", label: "It's very fast for encrypting large amounts of data" },
      { value: "keys", label: "It doesn't require any keys" },
    ],
    correctAnswer: "speed",
    explanation: "Symmetric encryption is very fast and efficient, making it ideal for encrypting large amounts of data like files or real-time communications.",
  },
];

export default function SymmetricLab() {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState("AES");
  const [encryptedText, setEncryptedText] = useState("");
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());
  const queryClient = useQueryClient();

  const updateProgressMutation = useMutation({
    mutationFn: async (progressData: {
      labType: string;
      completionPercentage: number;
      completedSteps: string[];
    }) => {
      const response = await apiRequest("POST", "/api/progress", progressData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/progress"] });
    },
  });

  const markStepComplete = (step: string) => {
    const newCompletedSteps = new Set(completedSteps);
    newCompletedSteps.add(step);
    setCompletedSteps(newCompletedSteps);
  };

  useEffect(() => {
    const totalSteps = 4; // theory, algorithm-selection, encryption, decryption
    const completionPercentage = Math.round((completedSteps.size / totalSteps) * 100);
    
    if (completedSteps.size > 0) {
      updateProgressMutation.mutate({
        labType: "symmetric",
        completionPercentage,
        completedSteps: Array.from(completedSteps),
      });
    }
  }, [completedSteps]);

  useEffect(() => {
    markStepComplete("theory");
  }, []);

  const handleAlgorithmSelect = (algorithm: string) => {
    setSelectedAlgorithm(algorithm);
    markStepComplete("algorithm-selection");
  };

  const handleEncryptionComplete = (ciphertext: string) => {
    setEncryptedText(ciphertext);
    markStepComplete("encryption");
  };

  const selectedAlgorithmInfo = ALGORITHM_INFO[selectedAlgorithm as keyof typeof ALGORITHM_INFO];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-green-900">
      <main id="main-content" className="max-w-7xl mx-auto container-padding section-spacing">
        {/* Skip to content for screen readers */}
        <a 
          href="#lab-content" 
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-edu-green text-white px-4 py-2 rounded-md z-[9999]"
        >
          Skip to lab content
        </a>

        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700">
          {/* Enhanced Header */}
          <header className="bg-gradient-to-br from-edu-green via-green-500 to-green-600 p-8 lg:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full -translate-x-12 translate-y-12"></div>
            
            <div className="relative z-10">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div className="mb-6 lg:mb-0">
                  <div className="flex items-center mb-4">
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mr-4">
                      <Lock size={32} className="text-white" />
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-heading">
                        Lab 1: Symmetric Encryption
                      </h1>
                      <p className="text-green-100 font-reading leading-reading text-lg md:text-xl">
                        Single-key cryptography fundamentals
                      </p>
                    </div>
                  </div>
                  <p className="text-green-100 font-reading leading-reading max-w-2xl">
                    Learn how single-key encryption works through interactive demonstrations. Master AES, DES, 3DES, and Blowfish algorithms with hands-on practice.
                  </p>
                </div>
                
                <div className="hidden lg:block">
                  <div className="w-32 h-32 bg-white/10 rounded-2xl flex items-center justify-center">
                    <Shield size={64} className="text-white/80" />
                  </div>
                </div>
              </div>
            </div>
          </header>

          <section id="lab-content" className="section-spacing-compact container-padding">
            <Tabs defaultValue="theory" className="w-full">
              <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-12 h-auto p-2 bg-gray-100 dark:bg-gray-700 rounded-2xl">
                <TabsTrigger 
                  value="theory" 
                  data-testid="tab-theory"
                  className="flex flex-col sm:flex-row items-center justify-center p-4 text-sm font-medium rounded-xl data-[state=active]:bg-white dark:data-[state=active]:bg-gray-600 data-[state=active]:text-edu-green data-[state=active]:shadow-md transition-all duration-200"
                >
                  <FileText className="mb-1 sm:mb-0 sm:mr-2" size={18} />
                  <span className="hidden sm:inline">Theory</span>
                  <span className="sm:hidden">Learn</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="process" 
                  data-testid="tab-process"
                  className="flex flex-col sm:flex-row items-center justify-center p-4 text-sm font-medium rounded-xl data-[state=active]:bg-white dark:data-[state=active]:bg-gray-600 data-[state=active]:text-edu-blue data-[state=active]:shadow-md transition-all duration-200"
                >
                  <Shield className="mb-1 sm:mb-0 sm:mr-2" size={18} />
                  <span className="hidden sm:inline">Process</span>
                  <span className="sm:hidden">Steps</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="lab" 
                  data-testid="tab-lab"
                  className="flex flex-col sm:flex-row items-center justify-center p-4 text-sm font-medium rounded-xl data-[state=active]:bg-white dark:data-[state=active]:bg-gray-600 data-[state=active]:text-edu-orange data-[state=active]:shadow-md transition-all duration-200"
                >
                  <Lock className="mb-1 sm:mb-0 sm:mr-2" size={18} />
                  <span className="hidden sm:inline">Interactive Lab</span>
                  <span className="sm:hidden">Practice</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="quiz" 
                  data-testid="tab-quiz"
                  className="flex flex-col sm:flex-row items-center justify-center p-4 text-sm font-medium rounded-xl data-[state=active]:bg-white dark:data-[state=active]:bg-gray-600 data-[state=active]:text-edu-purple data-[state=active]:shadow-md transition-all duration-200"
                >
                  <CheckCircle className="mb-1 sm:mb-0 sm:mr-2" size={18} />
                  <span className="hidden sm:inline">Knowledge Check</span>
                  <span className="sm:hidden">Quiz</span>
                </TabsTrigger>
              </TabsList>

            {/* Theory Tab */}
            <TabsContent value="theory" className="space-y-8">
              <div>
                <h2 className="heading-compact-lg text-gray-900 dark:text-white mb-4 tracking-heading text-center">
                  Understanding Symmetric Encryption
                </h2>
                <p className="text-compact text-gray-600 dark:text-gray-300 text-center mb-8 max-w-2xl mx-auto font-reading leading-reading">
                  Learn the fundamentals of single-key cryptography through interactive concepts and real-world examples
                </p>
                
                <div className="content-grid gap-4">
                  <div className="md:col-span-6 space-compact">
                    <Card className="bg-gradient-to-br from-edu-blue-light to-blue-50 dark:from-blue-900/20 dark:to-blue-800/20 border-edu-blue/20 card-hover">
                      <CardContent className="card-compact">
                        <div className="flex items-start">
                          <div className="w-10 h-10 bg-edu-blue rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                            <FileText className="text-white" size={20} />
                          </div>
                          <div>
                            <h3 className="heading-compact text-edu-blue mb-2 tracking-heading">Definition</h3>
                            <p className="text-compact text-gray-700 dark:text-gray-300 font-reading leading-reading">
                              One single key is used to encrypt (lock) and decrypt (unlock) the data. 
                              Both the sender and receiver must have the same key for successful communication.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-gradient-to-br from-edu-green-light to-green-50 dark:from-green-900/20 dark:to-green-800/20 border-edu-green/20 card-hover">
                      <CardContent className="card-compact">
                        <div className="flex items-start">
                          <div className="w-10 h-10 bg-edu-green rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                            <Lock className="text-white" size={20} />
                          </div>
                          <div>
                            <h3 className="heading-compact text-edu-green mb-2 tracking-heading">Real-World Analogy</h3>
                            <p className="text-compact text-gray-700 dark:text-gray-300 font-reading leading-reading">
                              It's like having one house key that both you and your friend can use to 
                              lock and unlock the same door. The key must be shared securely between both parties.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <div className="md:col-span-6 space-compact">
                    <Card className="bg-gradient-to-br from-edu-orange-light to-orange-50 dark:from-orange-900/20 dark:to-orange-800/20 border-edu-orange/20 card-hover">
                      <CardContent className="card-compact">
                        <div className="flex items-start">
                          <div className="w-10 h-10 bg-edu-orange rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                            <CheckCircle className="text-white" size={20} />
                          </div>
                          <div>
                            <h3 className="heading-compact text-edu-orange mb-3 tracking-heading">Advantages</h3>
                            <ul className="text-compact text-gray-700 dark:text-gray-300 space-compact-sm font-reading">
                              <li className="flex items-center">
                                <div className="w-1.5 h-1.5 bg-edu-orange rounded-full mr-2"></div>
                                Fast — excellent for large amounts of data
                              </li>
                              <li className="flex items-center">
                                <div className="w-1.5 h-1.5 bg-edu-orange rounded-full mr-2"></div>
                                Simple — easy to implement and understand
                              </li>
                              <li className="flex items-center">
                                <div className="w-1.5 h-1.5 bg-edu-orange rounded-full mr-2"></div>
                                Low computational overhead
                              </li>
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-gradient-to-br from-edu-red-light to-red-50 dark:from-red-900/20 dark:to-red-800/20 border-edu-red/20 card-hover">
                      <CardContent className="card-compact">
                        <div className="flex items-start">
                          <div className="w-10 h-10 bg-edu-red rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                            <Shield className="text-white" size={20} />
                          </div>
                          <div>
                            <h3 className="heading-compact text-edu-red mb-3 tracking-heading">Challenges</h3>
                            <ul className="text-compact text-gray-700 dark:text-gray-300 space-compact-sm font-reading">
                              <li className="flex items-center">
                                <div className="w-1.5 h-1.5 bg-edu-red rounded-full mr-2"></div>
                                Key sharing problem — secure distribution
                              </li>
                              <li className="flex items-center">
                                <div className="w-1.5 h-1.5 bg-edu-red rounded-full mr-2"></div>
                                How to safely share the key?
                              </li>
                              <li className="flex items-center">
                                <div className="w-1.5 h-1.5 bg-edu-red rounded-full mr-2"></div>
                                No authentication or non-repudiation
                              </li>
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Process Tab */}
            <TabsContent value="process" className="space-compact">
              <div>
                <h2 className="heading-compact-lg text-gray-900 dark:text-white mb-4 text-center">How It Works</h2>
                <Card className="bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700">
                  <CardContent className="card-compact">
                    <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 md:space-x-4">
                      {/* Step 1 */}
                      <div className="flex-1 text-center">
                        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-2">
                          <FileText className="text-edu-blue" size={20} />
                        </div>
                        <h4 className="heading-compact text-gray-900 dark:text-white mb-1">1. Plaintext</h4>
                        <p className="text-compact-xs text-gray-600 dark:text-gray-400">Original message</p>
                      </div>
                      <div className="text-gray-400 hidden md:block">
                        <ArrowRight size={20} />
                      </div>
                      {/* Step 2 */}
                      <div className="flex-1 text-center">
                        <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-2">
                          <Lock className="text-edu-green" size={20} />
                        </div>
                        <h4 className="heading-compact text-gray-900 dark:text-white mb-1">2. Encryption</h4>
                        <p className="text-compact-xs text-gray-600 dark:text-gray-400">Lock with secret key</p>
                      </div>
                      <div className="text-gray-400 hidden md:block">
                        <ArrowRight size={20} />
                      </div>
                      {/* Step 3 */}
                      <div className="flex-1 text-center">
                        <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center mx-auto mb-2">
                          <Shield className="text-edu-orange" size={20} />
                        </div>
                        <h4 className="heading-compact text-gray-900 dark:text-white mb-1">3. Ciphertext</h4>
                        <p className="text-compact-xs text-gray-600 dark:text-gray-400">Encrypted message</p>
                      </div>
                      <div className="text-gray-400 hidden md:block">
                        <ArrowRight size={20} />
                      </div>
                      {/* Step 4 */}
                      <div className="flex-1 text-center">
                        <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-2">
                          <Unlock className="text-edu-purple" size={20} />
                        </div>
                        <h4 className="heading-compact text-gray-900 dark:text-white mb-1">4. Decryption</h4>
                        <p className="text-compact-xs text-gray-600 dark:text-gray-400">Unlock with same key</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Interactive Lab Tab */}
            <TabsContent value="lab" className="space-compact">
              <div>
                <h2 className="heading-compact-lg text-gray-900 dark:text-white mb-4 text-center">Interactive Lab</h2>
                
                <AlgorithmSelector
                  algorithms={SYMMETRIC_ALGORITHMS}
                  selectedAlgorithm={selectedAlgorithm}
                  onSelect={handleAlgorithmSelect}
                  className="mb-4"
                />

                <div className="lab-grid mb-6">
                  <EncryptionDemo
                    algorithm={selectedAlgorithm}
                    onEncryptionComplete={handleEncryptionComplete}
                  />
                  <DecryptionDemo
                    algorithm={selectedAlgorithm}
                    encryptedText={encryptedText}
                  />
                </div>

                {/* Algorithm Information */}
                {selectedAlgorithmInfo && (
                  <Card className="bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700">
                    <CardContent className="card-compact">
                      <h3 className="heading-compact text-gray-900 dark:text-white mb-3">Algorithm Details</h3>
                      <div>
                        <h4 className="heading-compact text-edu-blue mb-2">{selectedAlgorithmInfo.name}</h4>
                        <p className="text-compact text-gray-700 dark:text-gray-300 mb-3">{selectedAlgorithmInfo.description}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h5 className="text-compact font-medium text-gray-900 dark:text-white mb-2">Characteristics:</h5>
                            <ul className="space-compact-sm text-compact-xs text-gray-700 dark:text-gray-300">
                              {selectedAlgorithmInfo.characteristics.map((char, index) => (
                                <li key={index} className="flex items-start">
                                  <div className="w-1 h-1 bg-edu-blue rounded-full mt-2 mr-2 flex-shrink-0"></div>
                                  {char}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h5 className="text-compact font-medium text-gray-900 dark:text-white mb-2">Common Uses:</h5>
                            <ul className="space-compact-sm text-compact-xs text-gray-700 dark:text-gray-300">
                              {selectedAlgorithmInfo.uses.map((use, index) => (
                                <li key={index} className="flex items-start">
                                  <div className="w-1 h-1 bg-edu-green rounded-full mt-2 mr-2 flex-shrink-0"></div>
                                  {use}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            {/* Knowledge Check Tab */}
            <TabsContent value="quiz">
              <KnowledgeCheck labType="symmetric" questions={KNOWLEDGE_QUESTIONS} />
            </TabsContent>
          </Tabs>
        </section>
      </div>
      </main>
    </div>
  );
}

function ArrowRight({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12,5 19,12 12,19"></polyline>
    </svg>
  );
}
