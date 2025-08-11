import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Unlock } from "lucide-react";
import { SymmetricCrypto } from "@/lib/crypto-utils";
import { useToast } from "@/hooks/use-toast";

interface DecryptionDemoProps {
  algorithm: string;
  encryptedText?: string;
}

export default function DecryptionDemo({ algorithm, encryptedText }: DecryptionDemoProps) {
  const [ciphertext, setCiphertext] = useState("");
  const [secretKey, setSecretKey] = useState("mySecretKey123");
  const [plaintext, setPlaintext] = useState("");
  const [isDecrypting, setIsDecrypting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (encryptedText) {
      setCiphertext(encryptedText);
    }
  }, [encryptedText]);

  const handleDecrypt = async () => {
    if (!ciphertext || !secretKey) {
      toast({
        title: "Missing Information",
        description: "Please enter both encrypted message and key",
        variant: "destructive",
      });
      return;
    }

    setIsDecrypting(true);
    
    try {
      const result = SymmetricCrypto.decrypt(ciphertext, secretKey, algorithm);
      
      if (result.success) {
        setPlaintext(result.plaintext);
        toast({
          title: "Decryption Successful",
          description: `Message decrypted using ${algorithm}`,
        });
      } else {
        throw new Error(result.error || "Decryption failed");
      }
    } catch (error) {
      toast({
        title: "Decryption Failed",
        description: "Wrong key or corrupted data",
        variant: "destructive",
      });
    } finally {
      setIsDecrypting(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-edu-blue-light to-blue-50 dark:from-blue-900/20 dark:to-blue-800/20 border border-edu-blue/20 rounded-lg">
      <div className="card-compact">
        <h4 className="heading-compact text-edu-blue mb-3 flex items-center">
          <Unlock className="mr-2" size={18} />
          Decryption Process
        </h4>
        <div className="space-compact">
          <div>
            <Label htmlFor="decryptCiphertext" className="block text-compact font-medium text-gray-700 dark:text-gray-300 mb-2">
              Encrypted Message (Ciphertext)
            </Label>
            <Textarea
              id="decryptCiphertext"
              placeholder="Paste encrypted message here..."
              value={ciphertext}
              onChange={(e) => setCiphertext(e.target.value)}
              className="resize-none font-mono text-compact-xs"
              rows={2}
              data-testid="input-ciphertext-decrypt"
            />
          </div>
          
          <div>
            <Label htmlFor="decryptKey" className="block text-compact font-medium text-gray-700 dark:text-gray-300 mb-2">
              Secret Key
            </Label>
            <Input
              id="decryptKey"
              type="text"
              placeholder="Enter the same secret key..."
              value={secretKey}
              onChange={(e) => setSecretKey(e.target.value)}
              className="text-compact"
              data-testid="input-decrypt-key"
            />
            <p className="text-compact-xs text-gray-500 dark:text-gray-400 mt-1">Must match the encryption key</p>
          </div>
          
          <Button
            onClick={handleDecrypt}
            disabled={isDecrypting}
            size="sm"
            className="w-full bg-edu-blue hover:bg-blue-600 text-white font-medium"
            data-testid="button-decrypt"
          >
            <Unlock className="mr-2" size={14} />
            {isDecrypting ? "Decrypting..." : "Decrypt Message"}
          </Button>
          
          <div>
            <Label htmlFor="decryptedText" className="block text-compact font-medium text-gray-700 dark:text-gray-300 mb-2">
              Decrypted Result (Plaintext)
            </Label>
            <Textarea
              id="decryptedText"
              value={plaintext}
              readOnly
              className="resize-none bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-compact"
              rows={2}
              placeholder="Decrypted message will appear here..."
              data-testid="text-decrypted-result"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
