"use client";

import { Document, Page, Text, View, StyleSheet, Image } from "@react-pdf/renderer";
import { certificateTemplates, type BulkCertificateConfig } from "@/lib/certificate/types";

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

interface CertificatePDFProps {
  config: BulkCertificateConfig;
  recipientName: string;
}

export function CertificatePDF({ config, recipientName }: CertificatePDFProps) {
  const template = certificateTemplates.find((t) => t.id === config.templateId)!;
  const description = config.description.replace(/\{\{name\}\}/g, recipientName);

  const styles = StyleSheet.create({
    page: {
      padding: 0,
      position: "relative",
    },
    backgroundImage: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
    },
    border: {
      position: "absolute",
      top: 20,
      left: 20,
      right: 20,
      bottom: 20,
      borderWidth: 3,
      borderColor: template.borderColor,
      borderRadius: 4,
    },
    innerBorder: {
      position: "absolute",
      top: 28,
      left: 28,
      right: 28,
      bottom: 28,
      borderWidth: 1,
      borderColor: template.accentColor,
      borderRadius: 2,
    },
    content: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: 60,
    },
    ornament: {
      fontSize: 24,
      color: template.accentColor,
      marginBottom: 15,
      textAlign: "center",
    },
    title: {
      fontSize: 28,
      fontFamily: "Helvetica-Bold",
      color: template.borderColor,
      textAlign: "center",
      textTransform: "uppercase",
      letterSpacing: 3,
      marginBottom: 20,
    },
    presentedTo: {
      fontSize: 12,
      color: "#666666",
      textAlign: "center",
      marginBottom: 8,
      textTransform: "uppercase",
      letterSpacing: 1.5,
    },
    recipientName: {
      fontSize: 36,
      fontFamily: "Helvetica-Bold",
      color: "#1a1a1a",
      textAlign: "center",
      marginBottom: 20,
      borderBottomWidth: 1,
      borderBottomColor: template.accentColor,
      paddingBottom: 8,
      paddingHorizontal: 30,
    },
    description: {
      fontSize: 13,
      color: "#444444",
      textAlign: "center",
      lineHeight: 1.6,
      maxWidth: 400,
      marginBottom: 30,
    },
    dateText: {
      fontSize: 11,
      color: "#666666",
      textAlign: "center",
      marginBottom: 40,
    },
    signatureSection: {
      flexDirection: "row",
      justifyContent: "space-between",
      width: "100%",
      paddingHorizontal: 40,
    },
    signatureBlock: {
      alignItems: "center",
      width: 180,
    },
    signatureLine: {
      width: 150,
      borderBottomWidth: 1,
      borderBottomColor: "#999999",
      marginBottom: 6,
    },
    signatoryName: {
      fontSize: 11,
      fontFamily: "Helvetica-Bold",
      color: "#333333",
      textAlign: "center",
    },
    signatoryTitle: {
      fontSize: 9,
      color: "#666666",
      textAlign: "center",
    },
    organization: {
      fontSize: 10,
      color: "#888888",
      textAlign: "center",
      marginTop: 4,
    },
  });

  return (
    <Document>
      <Page size="A4" orientation="landscape" style={styles.page}>
        {/* Custom background image */}
        {config.customBackground && (
          // eslint-disable-next-line jsx-a11y/alt-text
          <Image src={config.customBackground} style={styles.backgroundImage} />
        )}

        {/* Decorative borders (only if no custom background) */}
        {!config.customBackground && (
          <>
            <View style={styles.border} />
            <View style={styles.innerBorder} />
          </>
        )}

        {/* Content */}
        <View style={styles.content}>
          {!config.customBackground && (
            <Text style={styles.ornament}>✦ ✦ ✦</Text>
          )}

          <Text style={styles.title}>{config.title}</Text>

          <Text style={styles.presentedTo}>This is proudly presented to</Text>

          <Text style={styles.recipientName}>{recipientName}</Text>

          <Text style={styles.description}>{description}</Text>

          <Text style={styles.dateText}>
            Date: {formatDate(config.date)}
          </Text>

          {/* Signature */}
          {(config.signatory || config.organization) && (
            <View style={styles.signatureSection}>
              {config.signatory && (
                <View style={styles.signatureBlock}>
                  <View style={styles.signatureLine} />
                  <Text style={styles.signatoryName}>{config.signatory}</Text>
                  {config.signatoryTitle && (
                    <Text style={styles.signatoryTitle}>{config.signatoryTitle}</Text>
                  )}
                </View>
              )}
              {config.organization && (
                <View style={styles.signatureBlock}>
                  <View style={styles.signatureLine} />
                  <Text style={styles.signatoryName}>{config.organization}</Text>
                  <Text style={styles.signatoryTitle}>Organization</Text>
                </View>
              )}
            </View>
          )}
        </View>
      </Page>
    </Document>
  );
}
