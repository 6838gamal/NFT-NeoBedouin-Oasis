"use client";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/use-language";
import { Wallet } from "lucide-react";

export function WalletConnectButton({ className }: { className?: string }) {
    // In a real app, this would use a library like web3-react or wagmi
    // to handle wallet connection logic.
    const isConnected = false; 
    const { t } = useLanguage();

    return (
        <Button variant="outline" className={className}>
            <Wallet className="mr-2 h-4 w-4" />
            {isConnected ? t('disconnect_wallet') : t('connect_wallet')}
        </Button>
    )
}
