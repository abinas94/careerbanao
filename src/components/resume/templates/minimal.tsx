"use client";

import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import type { ResumeData } from "@/lib/resume/types";

const styles = StyleSheet.create({
  page: {
    padding: 50,
    fontSize: 10,
    fontFamily: "Helvetica",
    color: "#1f2937",
    lineHeight: 1.6,
  },
  header: {
    textAlign: "center",
    marginBottom: 30,
  },
  name: {
    fontSize: 26,
    fontFamily: "Helvetica-Bold",
    color: "#111827",
    marginBottom: 8,
    letterSpacing: 1,
  },
  contactRow: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 3,
  },
  contactItem: {
    fontSize: 9,
    color: "#6b7280",
  },
  separator: {
    fontSize: 9,
    color: "#d1d5db",
    marginHorizontal: 6,
  },
  section: {
    marginBottom: 22,
  },
  sectionTitle: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    color: "#374151",
    textTransform: "uppercase",
    letterSpacing: 2,
    marginBottom: 10,
    paddingBottom: 4,
    borderBottomWidth: 0.5,
    borderBottomColor: "#e5e7eb",
  },
  summary: {
    fontSize: 10,
    color: "#4b5563",
    textAlign: "center",
    lineHeight: 1.7,
    paddingHorizontal: 20,
  },
  entryContainer: {
    marginBottom: 14,
  },
  entryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 2,
  },
  entryTitle: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: "#1f2937",
  },
  entryDate: {
    fontSize: 9,
    color: "#9ca3af",
  },
  entrySubtitle: {
    fontSize: 10,
    color: "#6b7280",
    fontStyle: "italic",
    marginBottom: 3,
  },
  entryDescription: {
    fontSize: 9,
    color: "#4b5563",
    lineHeight: 1.6,
  },
  skillsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 6,
  },
  skillItem: {
    fontSize: 9,
    color: "#4b5563",
  },
  skillSeparator: {
    fontSize: 9,
    color: "#d1d5db",
  },
  languagesRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
  },
  languageItem: {
    fontSize: 9,
    color: "#6b7280",
  },
});

function formatDate(date: string): string {
  if (!date) return "";
  const [year, month] = date.split("-");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[parseInt(month) - 1]} ${year}`;
}

export function MinimalTemplate({ data }: { data: ResumeData }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.name}>{data.personalInfo.fullName.toUpperCase()}</Text>
          <View style={styles.contactRow}>
            <Text style={styles.contactItem}>{data.personalInfo.email}</Text>
            <Text style={styles.separator}>•</Text>
            <Text style={styles.contactItem}>{data.personalInfo.phone}</Text>
            <Text style={styles.separator}>•</Text>
            <Text style={styles.contactItem}>{data.personalInfo.location}</Text>
            {data.personalInfo.linkedin && (
              <>
                <Text style={styles.separator}>•</Text>
                <Text style={styles.contactItem}>{data.personalInfo.linkedin}</Text>
              </>
            )}
          </View>
        </View>

        {/* Summary */}
        {data.summary.summary && (
          <View style={styles.section}>
            <Text style={styles.summary}>{data.summary.summary}</Text>
          </View>
        )}

        {/* Experience */}
        {data.experience.entries.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Experience</Text>
            {data.experience.entries.map((exp) => (
              <View key={exp.id} style={styles.entryContainer}>
                <View style={styles.entryRow}>
                  <Text style={styles.entryTitle}>{exp.position}</Text>
                  <Text style={styles.entryDate}>
                    {formatDate(exp.startDate)} — {exp.current ? "Present" : formatDate(exp.endDate || "")}
                  </Text>
                </View>
                <Text style={styles.entrySubtitle}>{exp.company}</Text>
                <Text style={styles.entryDescription}>{exp.description}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Education */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Education</Text>
          {data.education.entries.map((edu) => (
            <View key={edu.id} style={styles.entryContainer}>
              <View style={styles.entryRow}>
                <Text style={styles.entryTitle}>{edu.degree} in {edu.field}</Text>
                <Text style={styles.entryDate}>
                  {formatDate(edu.startDate)} — {edu.current ? "Present" : formatDate(edu.endDate || "")}
                </Text>
              </View>
              <Text style={styles.entrySubtitle}>{edu.institution}</Text>
              {edu.grade && (
                <Text style={styles.entryDescription}>Grade: {edu.grade}</Text>
              )}
            </View>
          ))}
        </View>

        {/* Skills */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Skills</Text>
          <View style={styles.skillsRow}>
            {data.skills.skills.map((skill, i) => (
              <View key={skill} style={{ flexDirection: "row" }}>
                <Text style={styles.skillItem}>{skill}</Text>
                {i < data.skills.skills.length - 1 && (
                  <Text style={styles.skillSeparator}>  •  </Text>
                )}
              </View>
            ))}
          </View>
        </View>

        {/* Languages */}
        {data.skills.languages && data.skills.languages.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Languages</Text>
            <View style={styles.languagesRow}>
              {data.skills.languages.map((lang) => (
                <Text key={lang} style={styles.languageItem}>{lang}</Text>
              ))}
            </View>
          </View>
        )}
      </Page>
    </Document>
  );
}
