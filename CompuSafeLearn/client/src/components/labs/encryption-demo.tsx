import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock } from "lucide-react";
import { SymmetricCrypto } from "@/lib/crypto-utils";
import { useToast } from "@/hooks/use-toast";

interface EncryptionDemoProps {
  algorithm: string;
  onEncryptionComplete?: (ciphertext: string) => void;
}

export default function EncryptionDemo({ algorithm, onEncryptionComplete }: EncryptionDemoProps) {
  const [plaintext, setPlaintext] = useState("Hello, this is a secret message!");
  const [secretKey, setSecretKey] = useState("mySecretKey123");
  const [ciphertext, setCiphertext] = useState("");
  const [isEncrypting, setIsEncrypting] = useState(false);
  const { toast } = useToast();

  const handleEncrypt = async () => {
    if (!plaintext || !secretKey) {
      toast({
        title: "Missing Information",
        description: "Please enter both message and key",
        variant: "destructive",
      });
      return;
    }

    setIsEncrypting(true);
    
    try {
      const result = SymmetricCrypto.encrypt(plaintext, secretKey, algorithm);
      setCiphertext(result.ciphertext);
      onEncryptionComplete?.(result.ciphertext);
      
      toast({
        title: "Encryption Successful",
        description: `Message encrypted using ${algorithm}`,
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

  return (
    <div className="bg-gradient-to-br from-edu-green-light to-green-50 dark:from-green-900/20 dark:to-green-800/20 border border-edu-green/20 rounded-lg">
      <div className="card-compact">
        <h4 className="heading-compact text-edu-green mb-3 flex items-center">
          <Lock className="mr-2" size={18} />
          Encryption Process
        </h4>
        <div className="space-compact">
          <div>
            <Label htmlFor="plaintext" className="block text-compact font-medium text-gray-700 dark:text-gray-300 mb-2">
              Enter your message (Plaintext)
            </Label>
            <Textarea
              id="plaintext"
              placeholder="Type your secret message here..."
              value={plaintext}
              onChange={(e) => setPlaintext(e.target.value)}
              className="resize-none text-compact"
              rows={2}
              data-testid="input-plaintext"
            />
          </div>
          
          <div>
            <Label htmlFor="secretKey" className="block text-compact font-medium text-gray-700 dark:text-gray-300 mb-2">
              Secret Key
            </Label>
            <Input
              id="secretKey"
              type="text"
              placeholder="Enter your secret key..."
              value={secretKey}
              onChange={(e) => setSecretKey(e.target.value)}
              className="text-compact"
              data-testid="input-secret-key"
            />
            <p className="text-compact-xs text-gray-500 dark:text-gray-400 mt-1">Both sender and receiver need this same key</p>
          </div>
          
          <Button
            onClick={handleEncrypt}
            disabled={isEncrypting}
            size="sm"
            className="w-full bg-edu-green hover:bg-green-600 text-white font-medium"
            data-testid="button-encrypt"
          >
            <Lock className="mr-2" size={14} />
            {isEncrypting ? "Encrypting..." : "Encrypt Message"}
          </Button>
          
          <div>
            <Label htmlFor="ciphertext" className="block text-compact font-medium text-gray-700 dark:text-gray-300 mb-2">
              Encrypted Result (Ciphertext)
            </Label>
            <Textarea
              id="ciphertext"
              value={ciphertext}
              readOnly
              className="resize-none font-mono text-compact-xs bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              rows={2}
              placeholder="Encrypted message will appear here..."
              data-testid="text-ciphertext"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
