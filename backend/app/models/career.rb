class Career < ApplicationRecord
    has_many :subjects, dependent: :restrict_with_error
    validates :name, presence: true 

    validates :total_subjects,
            numericality: {
                only_integer: true,
                greater_than: 0
            }
    validates :approved_before,
            numericality: {
                only_integer: true,
                greater_than_or_equal_to: 0
            }
    validate :approved_before_within_total
    validate :only_one_career, on: :create

    def approved_count
    approved_before + subjects.passed.count
    end

    def pending_count
    total_subjects - approved_count
    end

    def progress
    (approved_count * 100.0 / total_subjects).round(1)
    end

    private

    def approved_before_within_total 
        return if approved_before.nil? || total_subjects.nil?

        if approved_before > total_subjects
            errors.add(
                :approved_before,
                "no puede superar el total de materias"
            )
        end
    end 

    def only_one_career 
        if Career.exists? 
            errors.add(
                :base,
                "Ya existe una carrera registrada"
            )
        end 
    end 
end
