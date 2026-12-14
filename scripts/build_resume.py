"""Build Rui-Jia Meng's resume PDF.

    python scripts/build_resume.py

Writes public/Rui-Jia_Meng_Resume.pdf — the file the site links from the hero.
Keep the wording here in step with the `experience` and `skills` arrays in
app/page.tsx so the CV and the site never drift apart.

Spacing is driven by the constants in SPACE below; every gap on the page comes
from one of them rather than from ad-hoc nudges, which is what keeps the
vertical rhythm even.
"""
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import letter
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "Rui-Jia_Meng_Resume.pdf"

W, H = letter
LEFT, RIGHT, TOP, BOTTOM = 47, 47, 34, 30
CONTENT = W - LEFT - RIGHT

NAVY, TEAL, INK, MUTED, RULE = map(
    HexColor, ["#193149", "#007179", "#262B30", "#586069", "#7FA9B0"]
)

# One place for every vertical gap on the page.
SPACE = {
    "before_section": 9.0,    # above a section heading
    "rule_gap": 4.0,          # heading baseline -> rule
    "after_rule": 11.0,       # rule -> first line of content
    "after_role": 10.8,       # role heading -> its first bullet
    "between_roles": 6.5,     # previous bullet -> next role heading
    "bullet_leading": 10.0,
    "after_bullet": 1.9,
    "after_para": 4.5,
}

FONT, BOLD, ITALIC = "Helvetica", "Helvetica-Bold", "Helvetica-Oblique"


def wrap(text, font, size, width):
    words, lines, current = text.split(), [], ""
    for word in words:
        trial = word if not current else f"{current} {word}"
        if stringWidth(trial, font, size) <= width:
            current = trial
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


c = canvas.Canvas(str(OUT), pagesize=letter)
c.setTitle("Rui-Jia Meng - Resume")
c.setAuthor("Rui-Jia Meng")
c.setSubject("Data Platform Engineer / Software Engineer")
y = H - TOP


def centered(text, font, size, color, gap):
    global y
    c.setFont(font, size)
    c.setFillColor(color)
    c.drawCentredString(W / 2, y, text)
    y -= gap


def section(title):
    global y
    y -= SPACE["before_section"]
    c.setFont(BOLD, 9.4)
    c.setFillColor(NAVY)
    c.drawString(LEFT, y, title.upper())
    y -= SPACE["rule_gap"]
    c.setStrokeColor(RULE)
    c.setLineWidth(0.65)
    c.line(LEFT, y, W - RIGHT, y)
    y -= SPACE["after_rule"]


def paragraph(text, size=9.1, leading=11.0):
    global y
    c.setFont(FONT, size)
    c.setFillColor(INK)
    for line in wrap(text, FONT, size, CONTENT):
        c.drawString(LEFT, y, line)
        y -= leading
    y -= SPACE["after_para"]


def role(title, org, dates, first=False):
    """A job heading. Roles after the first in a section get breathing room
    above them so each position reads as its own block."""
    global y
    if not first:
        y -= SPACE["between_roles"]
    c.setFont(BOLD, 9.15)
    c.setFillColor(INK)
    c.drawString(LEFT, y, f"{title} |")
    x = LEFT + stringWidth(f"{title} | ", BOLD, 9.15)
    c.setFillColor(TEAL)
    c.drawString(x, y, org)
    c.setFillColor(MUTED)
    c.setFont(BOLD, 8.5)
    c.drawRightString(W - RIGHT, y, dates)
    y -= SPACE["after_role"]


def bullet(text, size=8.45, leading=None, after=None):
    global y
    leading = leading or SPACE["bullet_leading"]
    after = SPACE["after_bullet"] if after is None else after
    marker_x, text_x = LEFT + 2, LEFT + 12
    lines = wrap(text, FONT, size, CONTENT - 12)
    c.setFillColor(TEAL)
    c.setFont(BOLD, 8)
    c.drawString(marker_x, y, "•")
    c.setFillColor(INK)
    c.setFont(FONT, size)
    for line in lines:
        c.drawString(text_x, y, line)
        y -= leading
    y -= after


# ----------------------------------------------------------------- header
centered("RUI-JIA MENG", BOLD, 22, NAVY, 18)
centered("DATA PLATFORM ENGINEER  |  SOFTWARE ENGINEER", BOLD, 9.8, TEAL, 13)
centered(
    "Montreal, QC  |  514-262-8618  |  ruijiameng123@gmail.com  |  "
    "linkedin.com/in/rui-jia-meng-347088239",
    FONT, 7.9, MUTED, 11,
)
centered("English, French & Chinese - Fluent", ITALIC, 8.0, MUTED, 11)

# ----------------------------------------------------------------- profile
section("Professional Profile")
paragraph(
    "Data platform and software engineer with hands-on experience building production "
    "ETL/ELT pipelines, BigQuery data models, operational automations, and internal "
    "applications. Skilled at connecting APIs, databases, spreadsheets, and business "
    "systems into reliable workflows, with additional experience in embedded-device "
    "testing and full-stack development."
)

# ----------------------------------------------------------------- education
section("Education")
role("Bachelor of Software Engineering, Minor in Statistics", "McGill University",
     "May 2026", first=True)
y += 4.0   # no bullets follow this line, so give back part of the bullet gap

# ----------------------------------------------------------------- skills
section("Technical Skills")
SKILLS = [
    ("Languages",
     "Python, SQL, TypeScript, JavaScript, Java, C#, C, C++, PHP, Bash, XML, HTML5, CSS3"),
    ("Data & Cloud",
     "ETL/ELT, data modeling, validation, data quality, REST APIs, Pandas, NumPy, "
     "BigQuery, GCP, MySQL, PostgreSQL, AWS, Azure"),
    ("Web & Servers",
     "React, Node.js/Express, Django, Spring Boot, Spring MVC, Apache HTTP Server, XAMPP"),
    ("Engineering Tools",
     "Git, GitHub, GitLab, Linux, Jira, JUnit, pytest, Jest, integration testing, TDD"),
]
for label, value in SKILLS:
    c.setFont(BOLD, 8.45)
    c.setFillColor(NAVY)
    c.drawString(LEFT, y, f"{label}:")
    x = LEFT + stringWidth(f"{label}: ", BOLD, 8.45)
    lines = wrap(value, FONT, 8.45, CONTENT - (x - LEFT))
    c.setFont(FONT, 8.45)
    c.setFillColor(INK)
    for i, line in enumerate(lines):
        c.drawString(x if i == 0 else LEFT, y, line)
        y -= 10.0
    y -= 1.5

# ----------------------------------------------------------------- experience
section("Professional Experience")

role("Data Platform Engineer / Data Engineer", "Gestion Zagora",
     "May 2026 - Present", first=True)
for t in [
    "Design and maintain production Python and SQL ETL/ELT pipelines integrating "
    "property-management platforms, CRM data, APIs, Google Sheets, and internal "
    "operational systems.",
    "Architect BigQuery databases and models, including partitioned tables, historical "
    "snapshots, reference datasets, and reporting layers for leasing, renewals, rented "
    "units, and property operations.",
    "Automate end-to-end extraction, transformation, validation, deduplication, and "
    "synchronization across thousands of residential units and multiple portfolios, "
    "producing consistent, analysis-ready data for reporting and operational decisions.",
    "Build full-stack internal applications with TypeScript, HTML, and CSS that "
    "transform centralized database data into practical interfaces and workflow tools "
    "for day-to-day operational teams.",
    "Develop report-generation applications and automated management reports with "
    "reusable transformations, scheduled refreshes, and consistent business metrics.",
    "Create leasing applications that centralize unit, leasing, and operational "
    "information, reducing manual processing and improving access to current data.",
    "Improve warehouse performance, cost efficiency, and reliability through "
    "partitioning, efficient write patterns, historical-storage design, and "
    "data-quality controls.",
]:
    bullet(t)

role("R&D Test Engineer Intern", "Boston Scientific", "Jun 2024 - Oct 2024")
for t in [
    "Conducted functional and system testing for the SmartFreeze 5.0 medical device, "
    "supporting compliance with software quality and performance standards.",
    "Developed automated C test scripts for an STM32-based custom board to validate "
    "hardware functionality and improve test reliability.",
    "Wrote Python test scripts to investigate and reproduce hardware-software "
    "integration failures on the embedded target.",
    "Documented defects and test results in Jira, maintaining a traceable record of "
    "each reproduction and its outcome.",
    "Collaborated with cross-functional engineers to troubleshoot root causes and "
    "verify fixes before release.",
]:
    bullet(t)

role("Software / Data Analyst Intern", "Ren Ren Inc.", "May 2023 - Sep 2023")
for t in [
    "Built Python data-processing workflows with Pandas and NumPy to clean, organize, "
    "and analyze information used for planning and resource matching.",
    "Worked with MySQL, Spring MVC, and XML configuration to connect application logic "
    "with business-process and data-management requirements.",
    "Developed reusable scripts and design patterns that reduced repetitive work and "
    "improved the consistency of internal processes.",
]:
    bullet(t)

role("Web Developer / Designer", "McGill CSSA", "Sep 2022 - Jan 2024")
for t in [
    "Built, redesigned, and maintained responsive web pages with HTML, CSS, and "
    "JavaScript, improving usability, navigation, and page performance.",
    "Supported dynamic PHP backend features on an Apache/XAMPP stack, including "
    "form-data handling and client-server integration; designed event graphics in Canva.",
    "Automated repetitive team tasks with Python scripts, saving approximately 50 hours "
    "per month.",
]:
    bullet(t)

# ----------------------------------------------------------------- projects
section("Selected Projects")
for name, desc in [
    ("AI Study Assistant",
     "Built a Django application that converts uploaded documents into concise "
     "summaries and audio-style learning content."),
    ("Software Testing & API Quality",
     "Designed and tested REST APIs in Python using static and dynamic analysis; built "
     "unit and behavior-driven tests with Cucumber and Gherkin, used SonarQube and "
     "exploratory testing, and identified 10+ defects."),
    ("Game Development",
     "Built Unity games in C# including a first-person stealth game driven by a "
     "hierarchical task network planner, a visibility-graph navigation sandbox, and a "
     "pinball table with hand-written collision response."),
]:
    bullet(f"{name}: {desc}", size=8.25, leading=9.8, after=1.8)

if y < BOTTOM:
    raise SystemExit(f"Content overflowed the page: y={y:.1f} (floor {BOTTOM})")

c.setFillColor(MUTED)
c.setFont(FONT, 6.8)
c.drawCentredString(W / 2, 18, "Rui-Jia Meng | Resume")
c.save()

print(f"wrote {OUT}")
print(f"remaining space above the bottom margin: {y - BOTTOM:.1f}pt")
