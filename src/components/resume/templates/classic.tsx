"use client";

import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import type { ResumeData } from "@/lib/resume/types";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 10,
    fontFamily: "Helvetica",
    color: "#333333",
    lineHeight: 1.5,
  },
  header: {
    marginBottom: 20,
    borderBottomWidth: 2,
    borderBottomColor: "#2563eb",
    paddingBottom: 12,
  },
  name: {
    fontSize: 24,
    fontFamily: "Helvetica-Bold",
    color: "#111827",
    marginBottom: 6,
  },
  contactRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 4,
  },
  contactItem: {
    fontSize: 9,
    color: "#555555",
    marginRight: 12,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    color: "#2563eb",
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  entryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 2,
  },
  entryTitle: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: "#111827",
  },
  entryDate: {
    fontSize: 9,
    color: "#666666",
  },
  entrySubtitle: {
    fontSize: 10,
    color: "#444444",
    marginBottom: 4,
  },
  entryDescription: {
    fontSize: 9,
    color: "#555555",
    lineHeight: 1.6,
  },
  skillsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 4,
  },
  skillTag: {
    fontSize: 9,
    backgroundColor: "#eff6ff",
    color: "#2563eb",
    padding: "3 8",
    borderRadius: 3,
  },
  summary: {
    fontSize: 10,
    color: "#444444",
    lineHeight: 1.6,
  },
  languageRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  languageItem: {
    fontSize: 9,
    color: "#555555",
  },
});

function formatDate(date: string): string {
  if (!date) return "";
  const [year, month] = date.split("-");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[parseInt(month) - 1]} ${year}`;
}

export function ClassicTemplate({ data }: { data: ResumeData }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.name}>{data.personalInfo.fullName}</Text>
          <View style={styles.contactRow}>
            <Text style={styles.contactItem}>{data.personalInfo.email}</Text>
            <Text style={styles.contactItem}>|</Text>
            <Text style={styles.contactItem}>{data.personalInfo.phone}</Text>
            <Text style={styles.contactItem}>|</Text>
            <Text style={styles.contactItem}>{data.personalInfo.location}</Text>
            {data.personalInfo.linkedin && (
              <>
                <Text style={styles.contactItem}>|</Text>
                <Text style={styles.contactItem}>{data.personalInfo.linkedin}</Text>
              </>
            )}
            {data.personalInfo.portfolio && (
              <>
                <Text style={styles.contactItem}>|</Text>
                <Text style={styles.contactItem}>{data.personalInfo.portfolio}</Text>
              </>
            )}
          </View>
        </View>

        {/* Summary */}
        {data.summary.summary && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Professional Summary</Text>
            <Text style={styles.summary}>{data.summary.summary}</Text>
          </View>
        )}

        {/* Experience */}
        {data.experience.entries.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Experience</Text>
            {data.experience.entries.map((exp) => (
              <View key={exp.id} style={{ marginBottom: 10 }}>
                <View style={styles.entryHeader}>
                  <Text style={styles.entryTitle}>{exp.position}</Text>
                  <Text style={styles.entryDate}>
                    {formatDate(exp.startDate)} - {exp.current ? "Present" : formatDate(exp.endDate || "")}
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
            <View key={edu.id} style={{ marginBottom: 10 }}>
              <View style={styles.entryHeader}>
                <Text style={styles.entryTitle}>{edu.degree} in {edu.field}</Text>
                <Text style={styles.entryDate}>
                  {formatDate(edu.startDate)} - {edu.current ? "Present" : formatDate(edu.endDate || "")}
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
          <View style={styles.skillsContainer}>
            {data.skills.skills.map((skill) => (
              <Text key={skill} style={styles.skillTag}>{skill}</Text>
            ))}
          </View>
        </View>

        {/* Languages */}
        {data.skills.languages && data.skills.languages.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Languages</Text>
            <View style={styles.languageRow}>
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
