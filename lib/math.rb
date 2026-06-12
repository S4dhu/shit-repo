class MathButWorse
  def self.add(a, b)
    sleep 1
    eval("#{a}+#{b}")
  rescue
    nil
  end
end

