"""
Anna University GPA & CGPA Calculator
Python implementation with tabulate formatting

Note: This requires the 'tabulate' library which can be installed with:
pip install tabulate

In WebContainer environment, only standard library is available,
so the web version above provides the full functionality.
"""

import sys

# Grade point mapping as per Anna University
GRADE_MAPPING = {
    'O': 10,
    'A+': 9, 
    'A': 8,
    'B+': 7,
    'B': 6,
    'C': 5,
    'U': 0
}

def get_grade_points(grade):
    """Get grade points for a given grade"""
    return GRADE_MAPPING.get(grade.upper(), 0)

def get_subject_details():
    """Get subject details from user input"""
    subjects = []
    
    try:
        num_subjects = int(input("Enter the number of subjects: "))
    except ValueError:
        print("Invalid input! Please enter a valid number.")
        return []
    
    for i in range(num_subjects):
        print(f"\n--- Subject {i + 1} ---")
        
        name = input("Enter subject name: ").strip()
        
        try:
            credits = int(input("Enter credits: "))
        except ValueError:
            print("Invalid credits! Using 0.")
            credits = 0
            
        print("Available grades: O, A+, A, B+, B, C, U")
        grade = input("Enter grade: ").strip().upper()
        
        if grade not in GRADE_MAPPING:
            print(f"Invalid grade '{grade}'! Using 'U'.")
            grade = 'U'
            
        grade_points = get_grade_points(grade)
        weighted_score = grade_points * credits
        
        subjects.append({
            'name': name,
            'credits': credits,
            'grade': grade,
            'grade_points': grade_points,
            'weighted_score': weighted_score
        })
    
    return subjects

def display_results_table(subjects, title="Subject Details"):
    """Display results in tabular format"""
    print(f"\n{title}")
    print("=" * 80)
    
    # Header
    print(f"{'Subject Name':<25} {'Credits':<8} {'Grade':<6} {'Grade Points':<12} {'Weighted Score':<15}")
    print("-" * 80)
    
    # Subject rows
    total_credits = 0
    total_weighted_score = 0
    
    for subject in subjects:
        if subject['grade'] != 'U' and subject['name'] and subject['credits'] > 0:
            print(f"{subject['name']:<25} {subject['credits']:<8} {subject['grade']:<6} "
                  f"{subject['grade_points']:<12} {subject['weighted_score']:<15}")
            total_credits += subject['credits']
            total_weighted_score += subject['weighted_score']
    
    # Total row
    print("-" * 80)
    print(f"{'Total':<25} {total_credits:<8} {'':<6} {'':<12} {total_weighted_score:<15}")
    print("=" * 80)
    
    return total_credits, total_weighted_score

def calculate_gpa(subjects):
    """Calculate GPA for a list of subjects"""
    valid_subjects = [s for s in subjects if s['grade'] != 'U' and s['name'] and s['credits'] > 0]
    
    if not valid_subjects:
        return 0.0
    
    total_weighted_score = sum(s['weighted_score'] for s in valid_subjects)
    total_credits = sum(s['credits'] for s in valid_subjects)
    
    return total_weighted_score / total_credits if total_credits > 0 else 0.0

def calculate_single_semester_gpa():
    """Calculate GPA for a single semester"""
    print("\n" + "="*50)
    print("         SINGLE SEMESTER GPA CALCULATION")
    print("="*50)
    
    subjects = get_subject_details()
    
    if not subjects:
        print("No valid subjects entered!")
        return
    
    total_credits, total_weighted_score = display_results_table(subjects)
    gpa = calculate_gpa(subjects)
    
    print(f"\nGPA for this semester: {gpa:.2f}")
    print(f"Total Credits: {total_credits}")
    print(f"Total Weighted Score: {total_weighted_score}")

def calculate_cgpa():
    """Calculate CGPA across multiple semesters"""
    print("\n" + "="*50)
    print("         CGPA CALCULATION (Multiple Semesters)")
    print("="*50)
    
    try:
        num_semesters = int(input("Enter the number of semesters: "))
    except ValueError:
        print("Invalid input! Please enter a valid number.")
        return
    
    all_semesters = []
    total_cumulative_weighted_score = 0
    total_cumulative_credits = 0
    
    for sem_num in range(1, num_semesters + 1):
        print(f"\n{'='*30} SEMESTER {sem_num} {'='*30}")
        
        subjects = get_subject_details()
        
        if not subjects:
            print(f"No valid subjects for semester {sem_num}!")
            continue
        
        # Display semester results
        total_credits, total_weighted_score = display_results_table(
            subjects, f"Semester {sem_num} Results"
        )
        
        gpa = calculate_gpa(subjects)
        
        semester_data = {
            'number': sem_num,
            'subjects': subjects,
            'gpa': gpa,
            'total_credits': total_credits,
            'total_weighted_score': total_weighted_score
        }
        
        all_semesters.append(semester_data)
        
        # Add to cumulative totals
        total_cumulative_weighted_score += total_weighted_score
        total_cumulative_credits += total_credits
        
        print(f"\nSemester {sem_num} GPA: {gpa:.2f}")
        print(f"Semester {sem_num} Credits: {total_credits}")
    
    if not all_semesters:
        print("No valid semesters to calculate CGPA!")
        return
    
    # Calculate CGPA
    cgpa = total_cumulative_weighted_score / total_cumulative_credits if total_cumulative_credits > 0 else 0.0
    
    # Display CGPA summary
    print(f"\n{'='*60}")
    print("                    CGPA SUMMARY")
    print(f"{'='*60}")
    
    print(f"{'Semester':<10} {'GPA':<8} {'Credits':<8} {'Weighted Score':<15}")
    print("-" * 45)
    
    for sem in all_semesters:
        print(f"{sem['number']:<10} {sem['gpa']:<8.2f} {sem['total_credits']:<8} {sem['total_weighted_score']:<15}")
    
    print("-" * 45)
    print(f"{'Total':<10} {'':<8} {total_cumulative_credits:<8} {total_cumulative_weighted_score:<15}")
    print(f"{'='*60}")
    print(f"CGPA: {cgpa:.2f}")
    print(f"Total Credits: {total_cumulative_credits}")
    print(f"{'='*60}")

def display_menu():
    """Display the main menu"""
    print("\n" + "="*60)
    print("           ANNA UNIVERSITY GPA & CGPA CALCULATOR")
    print("="*60)
    print("Select an option:")
    print("1. Calculate GPA for a single semester")
    print("2. Calculate CGPA across multiple semesters") 
    print("3. Exit")
    print("-" * 60)
    
    print("\nGrade Point Scale:")
    for grade, points in GRADE_MAPPING.items():
        print(f"  {grade}: {points}")
    print("="*60)

def main():
    """Main program loop"""
    while True:
        display_menu()
        
        try:
            choice = input("\nEnter your choice (1-3): ").strip()
        except (EOFError, KeyboardInterrupt):
            print("\nExiting...")
            break
        
        if choice == '1':
            calculate_single_semester_gpa()
        elif choice == '2':
            calculate_cgpa()
        elif choice == '3':
            print("\nThank you for using Anna University GPA & CGPA Calculator!")
            print("Academic Excellence Achieved! 🎓")
            break
        else:
            print("\nInvalid choice! Please select 1, 2, or 3.")
        
        # Ask if user wants to continue
        try:
            continue_choice = input("\nWould you like to perform another calculation? (y/n): ").strip().lower()
            if continue_choice in ['n', 'no']:
                print("\nThank you for using Anna University GPA & CGPA Calculator!")
                print("Academic Excellence Achieved! 🎓")
                break
        except (EOFError, KeyboardInterrupt):
            print("\nExiting...")
            break

if __name__ == "__main__":
    main()