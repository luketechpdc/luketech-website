"use client";

import { useState } from "react";
import { Box, Button, Card, Flex, Stack, Text, TextInput } from "@sanity/ui";
import { CopyIcon, RefreshIcon } from "@sanity/icons";
import { PatchEvent, set, type StringInputProps } from "sanity";

import { generateStaffToken, getStaffProfileUrl } from "@/utils/staff";

type CopiedValue = "token" | "url" | null;

/**
 * Field input for the staff QR token.
 *
 * The text itself is always read-only in the Studio (so a printed ID cannot be
 * silently edited); the only way to change it is the guarded "Regenerate"
 * action, which is why the token is always present before QR codes are stored.
 */
export function StaffQrTokenInput({ value, onChange, elementProps }: StringInputProps) {
  const [copied, setCopied] = useState<CopiedValue>(null);
  const [isConfirming, setIsConfirming] = useState(false);

  const token = typeof value === "string" ? value : "";
  const scanUrl = token ? getStaffProfileUrl(token) : "";

  const handleGenerate = () => {
    onChange(PatchEvent.from(set(generateStaffToken())));
    setIsConfirming(false);
    setCopied(null);
  };

  const copy = async (text: string, kind: Exclude<CopiedValue, null>) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      // Clipboard access can be blocked; the value stays visible for manual copy.
    }
  };

  return (
    <Stack space={3}>
      <Flex align="center" gap={2}>
        <Box flex={1}>
          <TextInput
            id={elementProps.id}
            value={token}
            readOnly
            placeholder="No QR token generated yet"
            fontSize={1}
          />
        </Box>
        {token ? (
          <Button
            mode="ghost"
            tone="caution"
            icon={RefreshIcon}
            text="Regenerate"
            onClick={() => setIsConfirming(true)}
          />
        ) : (
          <Button
            mode="default"
            tone="primary"
            icon={RefreshIcon}
            text="Generate token"
            onClick={handleGenerate}
          />
        )}
      </Flex>

      {isConfirming && (
        <Card padding={3} radius={2} tone="caution" border>
          <Stack space={3}>
            <Text size={1}>
              Regenerate this token? Every QR code already printed with the
              current token will stop working.
            </Text>
            <Flex gap={2} justify="flex-end">
              <Button
                mode="ghost"
                text="Cancel"
                onClick={() => setIsConfirming(false)}
              />
              <Button
                mode="default"
                tone="critical"
                text="Regenerate token"
                onClick={handleGenerate}
              />
            </Flex>
          </Stack>
        </Card>
      )}

      {token && (
        <Card padding={3} radius={2} tone="transparent" border>
          <Stack space={3}>
            <Stack space={2}>
              <Text size={1} weight="semibold">
                QR scan URL
              </Text>
              <Text size={1} style={{ wordBreak: "break-all" }}>
                {scanUrl}
              </Text>
            </Stack>
            <Flex gap={2} wrap="wrap">
              <Button
                mode="ghost"
                icon={CopyIcon}
                text={copied === "token" ? "Token copied" : "Copy token"}
                onClick={() => copy(token, "token")}
              />
              <Button
                mode="ghost"
                icon={CopyIcon}
                text={copied === "url" ? "URL copied" : "Copy URL"}
                onClick={() => copy(scanUrl, "url")}
              />
            </Flex>
          </Stack>
        </Card>
      )}

      <Text size={1} muted>
        Store this URL as the QR code on the staff ID. It is generated
        automatically when the staff record is created.
      </Text>
    </Stack>
  );
}
