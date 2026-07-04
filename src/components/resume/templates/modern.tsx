"use client";

import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import type { ResumeData } from "@/lib/resume/types";

const accentColor = "#7c3aed";
const lightAccent = "#f5f3ff";

const styles = StyleSheet.create({
  page: {
    flexDirection: "row",
    fontSize: 10,
    fontFamily: "Helvetica",
    color: "#333333",
  },
  sidebar: {
    width: "35%",
    backgroundColor: "#1e1b4b",
    padding: 24,
    color: "#ffffff",
  },
  main: {
    width: "65%",
    padding: 30,
  },
  name: {
    fontSize: 18,
    fontFamily: "Helvetica-Bold",
    color: "#ffffff",
    marginBottom: 4,
  },
  tagline: {
    fontSize: 9,
    color: "#c4b5fd",
    marginBottom: 20,
  },
  sidebarSection: {
    marginBottom: 18,
  },
  sidebarTitle: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    color: "#c4b5fd",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#4338ca",
    paddingBottom: 4,
  },
  contactItem: {
    fontSize: 9,
    color: "#e0e7ff",
    marginBottom: 5,
    lineHeight: 1.4,
  },
  skillTag: {
    fontSize: 8,
    color: "#ffffff",
    backgroundColor: "#4338ca",
    padding: "3 6",
    borderRadius: 2,
    marginBottom: 3,
    marginRight: 3,
  },
  skillsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 3,
  },
  languageItem: {
    fontSize: 9,
    color: "#e0e7ff",
    marginBottom: 3,
  },
  // Main content styles
  mainSection: {
    marginBottom: 18,
  },
  mainTitle: {
    fontSize: 13,
    fontFamily: "Helvetica-Bold",
    color: accentColor,
    marginBottom: 10,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  summary: {
    fontSize: 10,
    color: "#444444",
    lineHeight: 1.6,
  },
  entryContainer: {
    marginBottom: 12,
    paddingLeft: 10,
    borderLeftWidth: 2,
    borderLeftColor: lightAccent,
  },
  entryTitle: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: "#111827",
  },
  entrySubtitle: {
    fontSize: 9,
    color: accentColor,
    marginBottom: 2,
  },
  entryDate: {
    fontSize: 8,
    color: "#888888",
    marginBottom: 4,
  },
  entryDescription: {
    fontSize: 9,
    color: "#555555",
    lineHeight: 1.5,
  },
});

function formatDate(date: string): string {
  if (!date) return "";
  const [year, month] = date.split("-");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[parseInt(month) - 1]} ${year}`;
}

export function ModernTemplate({ data }: { data: ResumeData }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Sidebar */}
        <View style={styles.sidebar}>
          <Text style={styles.name}>{data.personalInfo.fullName}</Text>
          <Text style={styles.tagline}>
            {data.experience.entries.length > 0
              ? data.experience.entries[0].position
              : "Fresh Graduate"}
          </Text>

          {/* Contact */}
          <View style={styles.sidebarSection}>
            <Text style={styles.sidebarTitle}>Contact</Text>
            <Text style={styles.contactItem}>{data.personalInfo.email}</Text>
            <Text style={styles.contactItem}>{data.personalInfo.phone}</Text>
            <Text style={styles.contactItem}>{data.personalInfo.location}</Text>
            {data.personalInfo.linkedin && (
              <Text style={styles.contactItem}>{data.personalInfo.linkedin}</Text>
            )}
            {data.personalInfo.portfolio && (
              <Text style={styles.contactItem}>{data.personalInfo.portfolio}</Text>
            )}
          </View>

          {/* Skills */}
          <View style={styles.sidebarSection}>
            <Text style={styles.sidebarTitle}>Skills</Text>
            <View style={styles.skillsWrap}>
              {data.skills.skills.map((skill) => (
                <Text key={skill} style={styles.skillTag}>{skill}</Text>
              ))}
            </View>
          </View>

          {/* Languages */}
          {data.skills.languages && data.skills.languages.length > 0 && (
            <View style={styles.sidebarSection}>
              <Text style={styles.sidebarTitle}>Languages</Text>
              {data.skills.languages.map((lang) => (
                <Text key={lang} style={styles.languageItem}>• {lang}</Text>
              ))}
            </View>
          )}
        </View>

        {/* Main Content */}
        <View style={styles.main}>
          {/* Summary */}
          {data.summary.summary && (
            <View style={styles.mainSection}>
              <Text style={styles.mainTitle}>About Me</Text>
              <Text style={styles.summary}>{data.summary.summary}</Text>
            </View>
          )}

          {/* Experience */}
          {data.experience.entries.length > 0 && (
            <View style={styles.mainSection}>
              <Text style={styles.mainTitle}>Experience</Text>
              {data.experience.entries.map((exp) => (
                <View key={exp.id} style={styles.entryContainer}>
                  <Text style={styles.entryTitle}>{exp.position}</Text>
                  <Text style={styles.entrySubtitle}>{exp.company}</Text>
                  <Text style={styles.entryDate}>
                    {formatDate(exp.startDate)} - {exp.current ? "Present" : formatDate(exp.endDate || "")}
                  </Text>
                  <Text style={styles.entryDescription}>{exp.description}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Education */}
          <View style={styles.mainSection}>
            <Text style={styles.mainTitle}>Education</Text>
            {data.education.entries.map((edu) => (
              <View key={edu.id} style={styles.entryContainer}>
                <Text style={styles.entryTitle}>{edu.degree} in {edu.field}</Text>
                <Text style={styles.entrySubtitle}>{edu.institution}</Text>
                <Text style={styles.entryDate}>
                  {formatDate(edu.startDate)} - {edu.current ? "Present" : formatDate(edu.endDate || "")}
                </Text>
                {edu.grade && (
                  <Text style={styles.entryDescription}>Grade: {edu.grade}</Text>
                )}
              </View>
            ))}
          </View>
        </View>
      </Page>
    </Document>
  );
}
