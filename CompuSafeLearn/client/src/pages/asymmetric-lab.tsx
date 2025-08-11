import { useState, useEffect } from "react";
import { Key, Globe, Lock as LockIcon, Shield, CheckCircle, Eye, EyeOff } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import AlgorithmSelector from "@/components/labs/algorithm-selector";
import KeyGenerator from "@/components/labs/key-generator";
import KnowledgeCheck from "@/components/labs/knowledge-check";
import { ASYMMETRIC_ALGORITHMS, ALGORITHM_INFO, AsymmetricCrypto, type KeyPair } from "@/lib/crypto-utils";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const KNOWLEDGE_QUESTIONS = [
  {
    id: "asymmetric-keys",
    question: "What is the main difference between public and private keys?",
    options: [
      { value: "size", label: "Public keys are larger than private keys" },
      { value: "sharing", label: "Public keys can be shared freely, private keys must be kept secret" },
      { value: "algorithm", label: "They use different encryption algorithms" },
    ],
    correctAnswer: "sharing",
    explanation: "Public keys are designed to be shared freely with anyone who wants to send you encrypted messages, while private keys must be kept absolutely secret and are used to decrypt messages.",
  },
  {
    id: "asymmetric-advantage",
    question: "What is the main advantage of asymmetric encryption over symmetric encryption?",
    options: [
      { value: "speed", label: "It's faster than symmetric encryption" },
      { value: "key-distribution", label: "It solves the key distribution problem" },
      { value: "security", label: "It's more secure than symmetric encryption" },
    ],
    correctAnswer: "key-distribution",
    explanation: "Asymmetric encryption solves the key distribution problem because the public key can be shared openly without compromising security, eliminating the need for a secure channel to exchange keys.",
  },
];

export default function AsymmetricLab() {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState("RSA");
  const [keyPair, setKeyPair] = useState<KeyPair | null>(null);
  const [plaintext, setPlaintext] = useState("Secret message for asymmetric encryption");
  const [ciphertext, setCiphertext] = useState("");
  const [decryptedText, setDecryptedText] = useState("");
  const [isEncrypting, setIsEncrypting] = useState(false);
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [showPrivateKey, setShowPrivateKey] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());
  
  const { toast } = useToast();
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
    const totalSteps = 5; // theory, algorithm-selection, key-generation, encryption, decryption
    const completionPercentage = Math.round((completedSteps.size / totalSteps) * 100);
    
    if (completedSteps.size > 0) {
      updateProgressMutation.mutate({
        labType: "asymmetric",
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
    // Reset key pair when algorithm changes
    setKeyPair(null);
    setCiphertext("");
    setDecryptedText("");
  };

  const handleKeyPairGenerated = (newKeyPair: KeyPair) => {
    setKeyPair(newKeyPair);
    markStepComplete("key-generation");
  };

  const handleEncrypt = async () => {
    if (!plaintext || !keyPair) {
      toast({
        title: "Missing Information",
        description: "Please generate keys and enter a message first",
        variant: "destructive",
      });
      return;
    }

    setIsEncrypting(true);
    
    try {
      const result = AsymmetricCrypto.encrypt(plaintext, keyPair.publicKey);
      setCiphertext(result.ciphertext);
      markStepComplete("encryption");
      
      toast({
        title: "Encryption Successful",
        description: "Message encrypted with public key",
      });
    } catch (error) {
      toast({
        title: "Encryption Failed",
        description: error instanceof Error ? error.message : "Unknown error occurred",
        variant: "destructive",
      });
    } finally {
      setIsEncrypting(false);
    }
  };

  const handleDecrypt = async () => {
    if (!ciphertext || !keyPair) {
      toast({
        title: "Missing Information", 
        description: "Please encrypt a message and ensure you have the private key",
        variant: "destructive",
      });
      return;
    }

    setIsDecrypting(true);
    
    try {
      const result = AsymmetricCrypto.decrypt(ciphertext, keyPair.privateKey);
      
      if (result.success) {
        setDecryptedText(result.plaintext);
        markStepComplete("decryption");
        toast({
          title: "Decryption Successful",
          description: "Message decrypted with private key",
        });
      } else {
        throw new Error(result.error || "Decryption failed");
      }
    } catch (error) {
      toast({
        title: "Decryption Failed",
        description: "Invalid private key or corrupted data",
        variant: "destructive",
      });
    } finally {
      setIsDecrypting(false);
    }
  };

  const selectedAlgorithmInfo = ALGORITHM_INFO[selectedAlgorithm as keyof typeof ALGORITHM_INFO];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-edu-purple to-purple-700 p-6">
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center">
            <Key className="mr-3" size={32} />
            Lab 2: Asymmetric Encryption
          </h1>
          <p className="text-purple-100">Discover the power of public-private key cryptography</p>
        </div>

        <div className="p-6">
          <Tabs defaultValue="theory" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="theory" data-testid="tab-theory">
                <Globe className="mr-2" size={16} />
                Theory
              </TabsTrigger>
              <TabsTrigger value="keys" data-testid="tab-keys">
                <Key className="mr-2" size={16} />
                Key Pairs
              </TabsTrigger>
              <TabsTrigger value="lab" data-testid="tab-lab">
                <LockIcon className="mr-2" size={16} />
                Interactive Lab
              </TabsTrigger>
              <TabsTrigger value="quiz" data-testid="tab-quiz">
                <CheckCircle className="mr-2" size={16} />
                Knowledge Check
              </TabsTrigger>
            </TabsList>

            {/* Theory Tab */}
            <TabsContent value="theory" className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Understanding Asymmetric Encryption</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <Card className="bg-purple-50 border-purple-200">
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-edu-purple mb-2">Definition</h3>
                        <p className="text-sm text-gray-700">
                          Two keys: Public key and Private key. Data encrypted with one can only be decrypted with the other.
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="bg-green-50 border-green-200">
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-edu-green mb-2">Mailbox Analogy</h3>
                        <p className="text-sm text-gray-700">
                          A special mailbox where anyone can put letters in (public key), but only you can open it with your private key.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="space-y-4">
                    <Card className="bg-blue-50 border-blue-200">
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-edu-blue mb-2">Key Characteristics</h3>
                        <ul className="text-sm text-gray-700 space-y-1">
                          <li>• Solves the key sharing problem</li>
                          <li>• Enables secure communication</li>
                          <li>• Slower than symmetric encryption</li>
                          <li>• Higher CPU usage</li>
                        </ul>
                      </CardContent>
                    </Card>
                    <Card className="bg-yellow-50 border-yellow-200">
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-yellow-600 mb-2">Common Uses</h3>
                        <ul className="text-sm text-gray-700 space-y-1">
                          <li>• Digital signatures</li>
                          <li>• Key exchange</li>
                          <li>• Authentication</li>
                          <li>• HTTPS/SSL certificates</li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Key Pairs Tab */}
            <TabsContent value="keys" className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Public-Private Key Relationship</h2>
                <Card className="bg-gray-50">
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Public Key */}
                      <div className="text-center">
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Globe className="text-edu-green" size={32} />
                        </div>
                        <h4 className="font-bold text-edu-green text-lg mb-2">Public Key</h4>
                        <Card className="bg-white">
                          <CardContent className="p-4">
                            <div className="space-y-2 text-sm text-gray-700">
                              <p className="flex items-center">
                                <CheckCircle className="text-green-500 mr-2" size={16} />
                                Share freely with everyone
                              </p>
                              <p className="flex items-center">
                                <CheckCircle className="text-green-500 mr-2" size={16} />
                                Used to encrypt messages
                              </p>
                              <p className="flex items-center">
                                <CheckCircle className="text-green-500 mr-2" size={16} />
                                Like a public mailbox slot
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                      
                      {/* Private Key */}
                      <div className="text-center">
                        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <LockIcon className="text-edu-red" size={32} />
                        </div>
                        <h4 className="font-bold text-edu-red text-lg mb-2">Private Key</h4>
                        <Card className="bg-white">
                          <CardContent className="p-4">
                            <div className="space-y-2 text-sm text-gray-700">
                              <p className="flex items-center">
                                <Shield className="text-red-500 mr-2" size={16} />
                                Keep absolutely secret
                              </p>
                              <p className="flex items-center">
                                <Shield className="text-red-500 mr-2" size={16} />
                                Used to decrypt messages
                              </p>
                              <p className="flex items-center">
                                <Shield className="text-red-500 mr-2" size={16} />
                                Like your personal mailbox key
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Interactive Lab Tab */}
            <TabsContent value="lab" className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Interactive Lab</h2>
                
                <AlgorithmSelector
                  algorithms={ASYMMETRIC_ALGORITHMS}
                  selectedAlgorithm={selectedAlgorithm}
                  onSelect={handleAlgorithmSelect}
                  className="mb-6"
                />

                <KeyGenerator
                  algorithm={selectedAlgorithm}
                  onKeyPairGenerated={handleKeyPairGenerated}
                />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                  {/* Encryption with Public Key */}
                  <div className="bg-green-50 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-edu-green mb-4 flex items-center">
                      <LockIcon className="mr-2" size={20} />
                      Step 2: Encrypt with Public Key
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="asymPlaintext" className="block text-sm font-medium text-gray-700 mb-2">
                          Message to encrypt
                        </Label>
                        <Textarea
                          id="asymPlaintext"
                          placeholder="Type your message here..."
                          value={plaintext}
                          onChange={(e) => setPlaintext(e.target.value)}
                          className="resize-none"
                          rows={3}
                          data-testid="input-asym-plaintext"
                        />
                      </div>
                      
                      <div>
                        <Label className="block text-sm font-medium text-gray-700 mb-2">
                          Recipient's Public Key
                        </Label>
                        <Textarea
                          value={keyPair?.publicKey || ""}
                          readOnly
                          className="resize-none font-mono text-xs bg-gray-100"
                          rows={3}
                          placeholder="Generate key pair first..."
                          data-testid="text-public-key-display"
                        />
                      </div>
                      
                      <Button
                        onClick={handleEncrypt}
                        disabled={isEncrypting || !keyPair}
                        className="w-full bg-edu-green hover:bg-edu-green text-white"
                        data-testid="button-asym-encrypt"
                      >
                        <LockIcon className="mr-2" size={16} />
                        {isEncrypting ? "Encrypting..." : "Encrypt with Public Key"}
                      </Button>
                      
                      <div>
                        <Label className="block text-sm font-medium text-gray-700 mb-2">
                          Encrypted Message
                        </Label>
                        <Textarea
                          value={ciphertext}
                          readOnly
                          className="resize-none font-mono text-xs bg-gray-100"
                          rows={4}
                          placeholder="Encrypted message will appear here..."
                          data-testid="text-asym-ciphertext"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Decryption with Private Key */}
                  <div className="bg-red-50 rounded-lg p-6">
                    <h4 className="text-lg font-semibold text-edu-red mb-4 flex items-center">
                      <Key className="mr-2" size={20} />
                      Step 3: Decrypt with Private Key
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <Label className="block text-sm font-medium text-gray-700 mb-2">
                          Encrypted Message
                        </Label>
                        <Textarea
                          value={ciphertext}
                          readOnly
                          className="resize-none font-mono text-xs bg-gray-100"
                          rows={3}
                          placeholder="Encrypt a message first..."
                          data-testid="text-ciphertext-for-decrypt"
                        />
                      </div>
                      
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <Label className="text-sm font-medium text-gray-700">
                            Your Private Key
                          </Label>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setShowPrivateKey(!showPrivateKey)}
                            data-testid="button-toggle-private-key"
                          >
                            {showPrivateKey ? <EyeOff size={14} /> : <Eye size={14} />}
                          </Button>
                        </div>
                        <Textarea
                          value={showPrivateKey ? (keyPair?.privateKey || "") : "••••••••••••••••••••"}
                          readOnly
                          className="resize-none font-mono text-xs bg-red-50 border-red-200"
                          rows={3}
                          placeholder="Generate key pair first..."
                          data-testid="text-private-key-display"
                        />
                      </div>
                      
                      <Button
                        onClick={handleDecrypt}
                        disabled={isDecrypting || !keyPair || !ciphertext}
                        className="w-full bg-edu-red hover:bg-edu-red text-white"
                        data-testid="button-asym-decrypt"
                      >
                        <Key className="mr-2" size={16} />
                        {isDecrypting ? "Decrypting..." : "Decrypt with Private Key"}
                      </Button>
                      
                      <div>
                        <Label className="block text-sm font-medium text-gray-700 mb-2">
                          Decrypted Message
                        </Label>
                        <Textarea
                          value={decryptedText}
                          readOnly
                          className="resize-none bg-gray-100"
                          rows={3}
                          placeholder="Decrypted message will appear here..."
                          data-testid="text-asym-decrypted"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Performance Comparison */}
                <Card className="bg-yellow-50 border-yellow-200">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-yellow-700 mb-4 flex items-center">
                      <Shield className="mr-2" size={20} />
                      Performance Comparison
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card className="bg-white">
                        <CardContent className="p-4">
                          <h4 className="font-semibold text-edu-blue mb-3">Symmetric Encryption</h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>Speed:</span>
                              <span className="font-medium text-green-600">Very Fast ⚡</span>
                            </div>
                            <div className="flex justify-between">
                              <span>CPU Usage:</span>
                              <span className="font-medium text-green-600">Low</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Best for:</span>
                              <span className="font-medium">Large files</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                      
                      <Card className="bg-white">
                        <CardContent className="p-4">
                          <h4 className="font-semibold text-edu-purple mb-3">Asymmetric Encryption</h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>Speed:</span>
                              <span className="font-medium text-orange-600">Slower 🐌</span>
                            </div>
                            <div className="flex justify-between">
                              <span>CPU Usage:</span>
                              <span className="font-medium text-orange-600">High</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Best for:</span>
                              <span className="font-medium">Key exchange</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CardContent>
                </Card>

                {/* Algorithm Information */}
                {selectedAlgorithmInfo && (
                  <Card className="bg-gray-50">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">Algorithm Details</h3>
                      <div>
                        <h4 className="font-semibold text-edu-purple mb-3">{selectedAlgorithmInfo.name}</h4>
                        <p className="text-gray-700 mb-4">{selectedAlgorithmInfo.description}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-700">
                          <div>
                            <h5 className="font-medium mb-2">Characteristics:</h5>
                            <ul className="space-y-1">
                              {selectedAlgorithmInfo.characteristics.map((char, index) => (
                                <li key={index}>• {char}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h5 className="font-medium mb-2">Common Uses:</h5>
                            <ul className="space-y-1">
                              {selectedAlgorithmInfo.uses.map((use, index) => (
                                <li key={index}>• {use}</li>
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
              <KnowledgeCheck labType="asymmetric" questions={KNOWLEDGE_QUESTIONS} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
