import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { RenderedDocument } from "@/lib/document-model";

const styles = StyleSheet.create({
  page: {
    padding: 48,
    fontSize: 10,
    fontFamily: "Times-Roman",
    color: "#201a14",
    lineHeight: 1.55,
  },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: "#b8aa91",
    paddingBottom: 18,
    marginBottom: 20,
  },
  eyebrow: {
    fontSize: 8,
    letterSpacing: 2,
    textTransform: "uppercase",
    color: "#7a5b25",
    marginBottom: 8,
  },
  title: {
    fontSize: 22,
    fontFamily: "Times-Bold",
    marginBottom: 8,
  },
  meta: {
    fontSize: 10,
    color: "#5a5147",
  },
  section: {
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 11,
    fontFamily: "Times-Bold",
    textTransform: "uppercase",
    letterSpacing: 1.2,
    color: "#392f22",
    marginBottom: 8,
  },
  paragraph: {
    marginBottom: 7,
  },
  footer: {
    marginTop: 20,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#d4c8b7",
    fontSize: 8,
    color: "#6a6258",
  },
});

export function BreederPdfDocument({ document }: { document: RenderedDocument }) {
  return (
    <Document title={document.title} author={document.preparedFor}>
      <Page size="LETTER" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>{document.preparedFor}</Text>
          <Text style={styles.title}>{document.title}</Text>
          <Text style={styles.meta}>
            {document.documentType} · {document.state}
          </Text>
        </View>
        {document.sections.map((section) => (
          <View key={section.id} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.text.split("\n\n").map((paragraph) => (
              <Text key={paragraph} style={styles.paragraph}>
                {paragraph}
              </Text>
            ))}
          </View>
        ))}
        <Text style={styles.footer}>{document.disclaimer}</Text>
      </Page>
    </Document>
  );
}
