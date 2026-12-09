"use client";

import { useEffect, useState } from "react";
import { Box, Button, Card, Flex, Stack, Text, TextInput } from "@sanity/ui";
import { CopyIcon, DownloadIcon, RefreshIcon } from "@sanity/icons";
import { PatchEvent, set, type StringInputProps } from "sanity";
import QRCode from "qrcode";

import { generateStaffToken, getStaffProfileUrl } from "@/utils/staff";

type CopiedValue = "token" | "url" | null;

const QR_COLORS = { dark: "#030B24", light: "#FFFFFF" };

function StaffQrCodeCard({
  token,
  scanUrl,
  copied,
  onCopyToken,
  onCopyUrl,
}: {
  token: string;
  scanUrl: string;
  copied: CopiedValue;
  onCopyToken: () => void;
  onCopyUrl: () => void;
}) {
  const [qrPreview, setQrPreview] = useState("");
  const [qrError, setQrError] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    let active = true;

    QRCode.toDataURL(scanUrl, {
      width: 480,
      margin: 1,
      errorCorrectionLevel: "M",
      color: QR_COLORS,
    })
      .then((dataUrl) => {
        if (active) setQrPreview(dataUrl);
      })
      .catch(() => {
        if (active) setQrError("Could not generate the QR preview.");
      });

    return () => {
      active = false;
    };
  }, [scanUrl]);

  const downloadQr = async () => {
    setIsDownloading(true);
    try {
      // Print-quality PNG with high error correction so the code survives wear.
      const dataUrl = await QRCode.toDataURL(scanUrl, {
        width: 1200,
        margin: 2,
        errorCorrectionLevel: "H",
        color: QR_COLORS,
      });

      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `luketech-staff-qr-${token.slice(0, 8)}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      setQrError(
        "Could not generate the QR image. Use the Copy URL option instead.",
      );
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <Card padding={3} radius={2} tone="transparent" border>
      <Stack space={3}>
        <Flex gap={3} wrap="wrap" align="flex-start">
          <Box
            style={{
              flexShrink: 0,
              borderRadius: 4,
              lineHeight: 0,
              background: "#fff",
              padding: 8,
            }}
          >
            {qrPreview ? (
              // eslint-disable-next-line @next/next/no-img-element -- data URLs cannot be optimized by next/image
              <img
                src={qrPreview}
                alt="Staff ID QR code"
                width={168}
                height={168}
                style={{ display: "block" }}
              />
            ) : (
              <Flex
                align="center"
                justify="center"
                style={{ width: 168, height: 168, padding: 8 }}
              >
                <Text size={1} muted align="center">
                  {qrError || "Generating QR…"}
                </Text>
              </Flex>
            )}
          </Box>

          <Box flex={1} style={{ minWidth: 190 }}>
            <Stack space={3}>
              <Stack space={2}>
                <Text size={1} weight="semibold">
                  QR code for the ID card
                </Text>
                <Text size={1} muted>
                  Download the PNG at print quality and place it on the staff ID
                  card before printing.
                </Text>
              </Stack>

              <Flex gap={2} wrap="wrap">
                <Button
                  mode="default"
                  tone="primary"
                  icon={DownloadIcon}
                  text={isDownloading ? "Preparing…" : "Download QR (PNG)"}
                  onClick={downloadQr}
                  disabled={isDownloading || !qrPreview}
                />
                <Button
                  mode="ghost"
                  icon={CopyIcon}
                  text={copied === "url" ? "URL copied" : "Copy URL"}
                  onClick={onCopyUrl}
                />
              </Flex>

              <Text size={1} muted style={{ wordBreak: "break-all" }}>
                {scanUrl}
              </Text>
            </Stack>
          </Box>
        </Flex>

        <Flex gap={2} wrap="wrap">
          <Button
            mode="ghost"
            icon={CopyIcon}
            text={copied === "token" ? "Token copied" : "Copy token"}
            onClick={onCopyToken}
          />
        </Flex>
      </Stack>
    </Card>
  );
}

/**
 * Field input for the staff QR token.
 *
 * The text itself is always read-only in the Studio (so a printed ID cannot be
 * silently edited); the only way to change it is the guarded "Regenerate"
 * action, which is why the token is always present before QR codes are stored.
 */
export function StaffQrTokenInput({
  value,
  onChange,
  elementProps,
}: StringInputProps) {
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
        <StaffQrCodeCard
          key={token}
          token={token}
          scanUrl={scanUrl}
          copied={copied}
          onCopyToken={() => copy(token, "token")}
          onCopyUrl={() => copy(scanUrl, "url")}
        />
      )}

      <Text size={1} muted>
        The QR code opens this staff member&apos;s profile. It is generated
        automatically when the record is created; reprinting the same ID reuses
        this token.
      </Text>
    </Stack>
  );
}
